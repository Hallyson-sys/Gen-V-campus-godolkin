/*
(The MIT License)

Copyright (C) 2014-2017 by Vitaly Puzrin and Andrei Tuputcyn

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

*/
!function(t){if("object"==typeof exports&&"undefined"!=typeof module)module.exports=t();else if("function"==typeof define&&define.amd)define([],t);else{("undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:this).pako=t()}}(function(){return function r(s,o,l){function h(e,t){if(!o[e]){if(!s[e]){var a="function"==typeof require&&require;if(!t&&a)return a(e,!0);if(d)return d(e,!0);var i=new Error("Cannot find module '"+e+"'");throw i.code="MODULE_NOT_FOUND",i}var n=o[e]={exports:{}};s[e][0].call(n.exports,function(t){return h(s[e][1][t]||t)},n,n.exports,r,s,o,l)}return o[e].exports}for(var d="function"==typeof require&&require,t=0;t<l.length;t++)h(l[t]);return h}({1:[function(t,e,a){"use strict";var s=t("./zlib/deflate"),o=t("./utils/common"),l=t("./utils/strings"),n=t("./zlib/messages"),r=t("./zlib/zstream"),h=Object.prototype.toString,d=0,f=-1,_=0,u=8;function c(t){if(!(this instanceof c))return new c(t);this.options=o.assign({level:f,method:u,chunkSize:16384,windowBits:15,memLevel:8,strategy:_,to:""},t||{});var e=this.options;e.raw&&0<e.windowBits?e.windowBits=-e.windowBits:e.gzip&&0<e.windowBits&&e.windowBits<16&&(e.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new r,this.strm.avail_out=0;var a=s.deflateInit2(this.strm,e.level,e.method,e.windowBits,e.memLevel,e.strategy);if(a!==d)throw new Error(n[a]);if(e.header&&s.deflateSetHeader(this.strm,e.header),e.dictionary){var i;if(i="string"==typeof e.dictionary?l.string2buf(e.dictionary):"[object ArrayBuffer]"===h.call(e.dictionary)?new Uint8Array(e.dictionary):e.dictionary,(a=s.deflateSetDictionary(this.strm,i))!==d)throw new Error(n[a]);this._dict_set=!0}}function i(t,e){var a=new c(e);if(a.push(t,!0),a.err)throw a.msg||n[a.err];return a.result}c.prototype.push=function(t,e){var a,i,n=this.strm,r=this.options.chunkSize;if(this.ended)return!1;i=e===~~e?e:!0===e?4:0,"string"==typeof t?n.input=l.string2buf(t):"[object ArrayBuffer]"===h.call(t)?n.input=new Uint8Array(t):n.input=t,n.next_in=0,n.avail_in=n.input.length;do{if(0===n.avail_out&&(n.output=new o.Buf8(r),n.next_out=0,n.avail_out=r),1!==(a=s.deflate(n,i))&&a!==d)return this.onEnd(a),!(this.ended=!0);0!==n.avail_out&&(0!==n.avail_in||4!==i&&2!==i)||("string"===this.options.to?this.onData(l.buf2binstring(o.shrinkBuf(n.output,n.next_out))):this.onData(o.shrinkBuf(n.output,n.next_out)))}while((0<n.avail_in||0===n.avail_out)&&1!==a);return 4===i?(a=s.deflateEnd(this.strm),this.onEnd(a),this.ended=!0,a===d):2!==i||(this.onEnd(d),!(n.avail_out=0))},c.prototype.onData=function(t){this.chunks.push(t)},c.prototype.onEnd=function(t){t===d&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=o.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg},a.Deflate=c,a.deflate=i,a.deflateRaw=function(t,e){return(e=e||{}).raw=!0,i(t,e)},a.gzip=function(t,e){return(e=e||{}).gzip=!0,i(t,e)}},{"./utils/common":3,"./utils/strings":4,"./zlib/deflate":8,"./zlib/messages":13,"./zlib/zstream":15}],2:[function(t,e,a){"use strict";var f=t("./zlib/inflate"),_=t("./utils/common"),u=t("./utils/strings"),c=t("./zlib/constants"),i=t("./zlib/messages"),n=t("./zlib/zstream"),r=t("./zlib/gzheader"),b=Object.prototype.toString;function s(t){if(!(this instanceof s))return new s(t);this.options=_.assign({chunkSize:16384,windowBits:0,to:""},t||{});var e=this.options;e.raw&&0<=e.windowBits&&e.windowBits<16&&(e.windowBits=-e.windowBits,0===e.windowBits&&(e.windowBits=-15)),!(0<=e.windowBits&&e.windowBits<16)||t&&t.windowBits||(e.windowBits+=32),15<e.windowBits&&e.windowBits<48&&0==(15&e.windowBits)&&(e.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new n,this.strm.avail_out=0;var a=f.inflateInit2(this.strm,e.windowBits);if(a!==c.Z_OK)throw new Error(i[a]);if(this.header=new r,f.inflateGetHeader(this.strm,this.header),e.dictionary&&("string"==typeof e.dictionary?e.dictionary=u.string2buf(e.dictionary):"[object ArrayBuffer]"===b.call(e.dictionary)&&(e.dictionary=new Uint8Array(e.dictionary)),e.raw&&(a=f.inflateSetDictionary(this.strm,e.dictionary))!==c.Z_OK))throw new Error(i[a])}function o(t,e){var a=new s(e);if(a.push(t,!0),a.err)throw a.msg||i[a.err];return a.result}s.prototype.push=function(t,e){var a,i,n,r,s,o=this.strm,l=this.options.chunkSize,h=this.options.dictionary,d=!1;if(this.ended)return!1;i=e===~~e?e:!0===e?c.Z_FINISH:c.Z_NO_FLUSH,"string"==typeof t?o.input=u.binstring2buf(t):"[object ArrayBuffer]"===b.call(t)?o.input=new Uint8Array(t):o.input=t,o.next_in=0,o.avail_in=o.input.length;do{if(0===o.avail_out&&(o.output=new _.Buf8(l),o.next_out=0,o.avail_out=l),(a=f.inflate(o,c.Z_NO_FLUSH))===c.Z_NEED_DICT&&h&&(a=f.inflateSetDictionary(this.strm,h)),a===c.Z_BUF_ERROR&&!0===d&&(a=c.Z_OK,d=!1),a!==c.Z_STREAM_END&&a!==c.Z_OK)return this.onEnd(a),!(this.ended=!0);o.next_out&&(0!==o.avail_out&&a!==c.Z_STREAM_END&&(0!==o.avail_in||i!==c.Z_FINISH&&i!==c.Z_SYNC_FLUSH)||("string"===this.options.to?(n=u.utf8border(o.output,o.next_out),r=o.next_out-n,s=u.buf2string(o.output,n),o.next_out=r,o.avail_out=l-r,r&&_.arraySet(o.output,o.output,n,r,0),this.onData(s)):this.onData(_.shrinkBuf(o.output,o.next_out)))),0===o.avail_in&&0===o.avail_out&&(d=!0)}while((0<o.avail_in||0===o.avail_out)&&a!==c.Z_STREAM_END);return a===c.Z_STREAM_END&&(i=c.Z_FINISH),i===c.Z_FINISH?(a=f.inflateEnd(this.strm),this.onEnd(a),this.ended=!0,a===c.Z_OK):i!==c.Z_SYNC_FLUSH||(this.onEnd(c.Z_OK),!(o.avail_out=0))},s.prototype.onData=function(t){this.chunks.push(t)},s.prototype.onEnd=function(t){t===c.Z_OK&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=_.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg},a.Inflate=s,a.inflate=o,a.inflateRaw=function(t,e){return(e=e||{}).raw=!0,o(t,e)},a.ungzip=o},{"./utils/common":3,"./utils/strings":4,"./zlib/constants":6,"./zlib/gzheader":9,"./zlib/inflate":11,"./zlib/messages":13,"./zlib/zstream":15}],3:[function(t,e,a){"use strict";var i="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Int32Array;a.assign=function(t){for(var e,a,i=Array.prototype.slice.call(arguments,1);i.length;){var n=i.shift();if(n){if("object"!=typeof n)throw new TypeError(n+"must be non-object");for(var r in n)e=n,a=r,Object.prototype.hasOwnProperty.call(e,a)&&(t[r]=n[r])}}return t},a.shrinkBuf=function(t,e){return t.length===e?t:t.subarray?t.subarray(0,e):(t.length=e,t)};var n={arraySet:function(t,e,a,i,n){if(e.subarray&&t.subarray)t.set(e.subarray(a,a+i),n);else for(var r=0;r<i;r++)t[n+r]=e[a+r]},flattenChunks:function(t){var e,a,i,n,r,s;for(e=i=0,a=t.length;e<a;e++)i+=t[e].length;for(s=new Uint8Array(i),e=n=0,a=t.length;e<a;e++)r=t[e],s.set(r,n),n+=r.length;return s}},r={arraySet:function(t,e,a,i,n){for(var r=0;r<i;r++)t[n+r]=e[a+r]},flattenChunks:function(t){return[].concat.apply([],t)}};a.setTyped=function(t){t?(a.Buf8=Uint8Array,a.Buf16=Uint16Array,a.Buf32=Int32Array,a.assign(a,n)):(a.Buf8=Array,a.Buf16=Array,a.Buf32=Array,a.assign(a,r))},a.setTyped(i)},{}],4:[function(t,e,a){"use strict";var l=t("./common"),n=!0,r=!0;try{String.fromCharCode.apply(null,[0])}catch(t){n=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch(t){r=!1}for(var h=new l.Buf8(256),i=0;i<256;i++)h[i]=252<=i?6:248<=i?5:240<=i?4:224<=i?3:192<=i?2:1;function d(t,e){if(e<65534&&(t.subarray&&r||!t.subarray&&n))return String.fromCharCode.apply(null,l.shrinkBuf(t,e));for(var a="",i=0;i<e;i++)a+=String.fromCharCode(t[i]);return a}h[254]=h[254]=1,a.string2buf=function(t){var e,a,i,n,r,s=t.length,o=0;for(n=0;n<s;n++)55296==(64512&(a=t.charCodeAt(n)))&&n+1<s&&56320==(64512&(i=t.charCodeAt(n+1)))&&(a=65536+(a-55296<<10)+(i-56320),n++),o+=a<128?1:a<2048?2:a<65536?3:4;for(e=new l.Buf8(o),n=r=0;r<o;n++)55296==(64512&(a=t.charCodeAt(n)))&&n+1<s&&56320==(64512&(i=t.charCodeAt(n+1)))&&(a=65536+(a-55296<<10)+(i-56320),n++),a<128?e[r++]=a:(a<2048?e[r++]=192|a>>>6:(a<65536?e[r++]=224|a>>>12:(e[r++]=240|a>>>18,e[r++]=128|a>>>12&63),e[r++]=128|a>>>6&63),e[r++]=128|63&a);return e},a.buf2binstring=function(t){return d(t,t.length)},a.binstring2buf=function(t){for(var e=new l.Buf8(t.length),a=0,i=e.length;a<i;a++)e[a]=t.charCodeAt(a);return e},a.buf2string=function(t,e){var a,i,n,r,s=e||t.length,o=new Array(2*s);for(a=i=0;a<s;)if((n=t[a++])<128)o[i++]=n;else if(4<(r=h[n]))o[i++]=65533,a+=r-1;else{for(n&=2===r?31:3===r?15:7;1<r&&a<s;)n=n<<6|63&t[a++],r--;1<r?o[i++]=65533:n<65536?o[i++]=n:(n-=65536,o[i++]=55296|n>>10&1023,o[i++]=56320|1023&n)}return d(o,i)},a.utf8border=function(t,e){var a;for((e=e||t.length)>t.length&&(e=t.length),a=e-1;0<=a&&128==(192&t[a]);)a--;return a<0?e:0===a?e:a+h[t[a]]>e?a:e}},{"./common":3}],5:[function(t,e,a){"use strict";e.exports=function(t,e,a,i){for(var n=65535&t|0,r=t>>>16&65535|0,s=0;0!==a;){for(a-=s=2e3<a?2e3:a;r=r+(n=n+e[i++]|0)|0,--s;);n%=65521,r%=65521}return n|r<<16|0}},{}],6:[function(t,e,a){"use strict";e.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],7:[function(t,e,a){"use strict";var o=function(){for(var t,e=[],a=0;a<256;a++){t=a;for(var i=0;i<8;i++)t=1&t?3988292384^t>>>1:t>>>1;e[a]=t}return e}();e.exports=function(t,e,a,i){var n=o,r=i+a;t^=-1;for(var s=i;s<r;s++)t=t>>>8^n[255&(t^e[s])];return-1^t}},{}],8:[function(t,e,a){"use strict";var l,_=t("../utils/common"),h=t("./trees"),u=t("./adler32"),c=t("./crc32"),i=t("./messages"),d=0,f=4,b=0,g=-2,m=-1,w=4,n=2,p=8,v=9,r=286,s=30,o=19,k=2*r+1,y=15,x=3,z=258,B=z+x+1,S=42,E=113,A=1,Z=2,R=3,C=4;function N(t,e){return t.msg=i[e],e}function O(t){return(t<<1)-(4<t?9:0)}function D(t){for(var e=t.length;0<=--e;)t[e]=0}function I(t){var e=t.state,a=e.pending;a>t.avail_out&&(a=t.avail_out),0!==a&&(_.arraySet(t.output,e.pending_buf,e.pending_out,a,t.next_out),t.next_out+=a,e.pending_out+=a,t.total_out+=a,t.avail_out-=a,e.pending-=a,0===e.pending&&(e.pending_out=0))}function U(t,e){h._tr_flush_block(t,0<=t.block_start?t.block_start:-1,t.strstart-t.block_start,e),t.block_start=t.strstart,I(t.strm)}function T(t,e){t.pending_buf[t.pending++]=e}function F(t,e){t.pending_buf[t.pending++]=e>>>8&255,t.pending_buf[t.pending++]=255&e}function L(t,e){var a,i,n=t.max_chain_length,r=t.strstart,s=t.prev_length,o=t.nice_match,l=t.strstart>t.w_size-B?t.strstart-(t.w_size-B):0,h=t.window,d=t.w_mask,f=t.prev,_=t.strstart+z,u=h[r+s-1],c=h[r+s];t.prev_length>=t.good_match&&(n>>=2),o>t.lookahead&&(o=t.lookahead);do{if(h[(a=e)+s]===c&&h[a+s-1]===u&&h[a]===h[r]&&h[++a]===h[r+1]){r+=2,a++;do{}while(h[++r]===h[++a]&&h[++r]===h[++a]&&h[++r]===h[++a]&&h[++r]===h[++a]&&h[++r]===h[++a]&&h[++r]===h[++a]&&h[++r]===h[++a]&&h[++r]===h[++a]&&r<_);if(i=z-(_-r),r=_-z,s<i){if(t.match_start=e,o<=(s=i))break;u=h[r+s-1],c=h[r+s]}}}while((e=f[e&d])>l&&0!=--n);return s<=t.lookahead?s:t.lookahead}function H(t){var e,a,i,n,r,s,o,l,h,d,f=t.w_size;do{if(n=t.window_size-t.lookahead-t.strstart,t.strstart>=f+(f-B)){for(_.arraySet(t.window,t.window,f,f,0),t.match_start-=f,t.strstart-=f,t.block_start-=f,e=a=t.hash_size;i=t.head[--e],t.head[e]=f<=i?i-f:0,--a;);for(e=a=f;i=t.prev[--e],t.prev[e]=f<=i?i-f:0,--a;);n+=f}if(0===t.strm.avail_in)break;if(s=t.strm,o=t.window,l=t.strstart+t.lookahead,h=n,d=void 0,d=s.avail_in,h<d&&(d=h),a=0===d?0:(s.avail_in-=d,_.arraySet(o,s.input,s.next_in,d,l),1===s.state.wrap?s.adler=u(s.adler,o,d,l):2===s.state.wrap&&(s.adler=c(s.adler,o,d,l)),s.next_in+=d,s.total_in+=d,d),t.lookahead+=a,t.lookahead+t.insert>=x)for(r=t.strstart-t.insert,t.ins_h=t.window[r],t.ins_h=(t.ins_h<<t.hash_shift^t.window[r+1])&t.hash_mask;t.insert&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[r+x-1])&t.hash_mask,t.prev[r&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=r,r++,t.insert--,!(t.lookahead+t.insert<x)););}while(t.lookahead<B&&0!==t.strm.avail_in)}function j(t,e){for(var a,i;;){if(t.lookahead<B){if(H(t),t.lookahead<B&&e===d)return A;if(0===t.lookahead)break}if(a=0,t.lookahead>=x&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+x-1])&t.hash_mask,a=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),0!==a&&t.strstart-a<=t.w_size-B&&(t.match_length=L(t,a)),t.match_length>=x)if(i=h._tr_tally(t,t.strstart-t.match_start,t.match_length-x),t.lookahead-=t.match_length,t.match_length<=t.max_lazy_match&&t.lookahead>=x){for(t.match_length--;t.strstart++,t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+x-1])&t.hash_mask,a=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart,0!=--t.match_length;);t.strstart++}else t.strstart+=t.match_length,t.match_length=0,t.ins_h=t.window[t.strstart],t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+1])&t.hash_mask;else i=h._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++;if(i&&(U(t,!1),0===t.strm.avail_out))return A}return t.insert=t.strstart<x-1?t.strstart:x-1,e===f?(U(t,!0),0===t.strm.avail_out?R:C):t.last_lit&&(U(t,!1),0===t.strm.avail_out)?A:Z}function K(t,e){for(var a,i,n;;){if(t.lookahead<B){if(H(t),t.lookahead<B&&e===d)return A;if(0===t.lookahead)break}if(a=0,t.lookahead>=x&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+x-1])&t.hash_mask,a=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),t.prev_length=t.match_length,t.prev_match=t.match_start,t.match_length=x-1,0!==a&&t.prev_length<t.max_lazy_match&&t.strstart-a<=t.w_size-B&&(t.match_length=L(t,a),t.match_length<=5&&(1===t.strategy||t.match_length===x&&4096<t.strstart-t.match_start)&&(t.match_length=x-1)),t.prev_length>=x&&t.match_length<=t.prev_length){for(n=t.strstart+t.lookahead-x,i=h._tr_tally(t,t.strstart-1-t.prev_match,t.prev_length-x),t.lookahead-=t.prev_length-1,t.prev_length-=2;++t.strstart<=n&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+x-1])&t.hash_mask,a=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),0!=--t.prev_length;);if(t.match_available=0,t.match_length=x-1,t.strstart++,i&&(U(t,!1),0===t.strm.avail_out))return A}else if(t.match_available){if((i=h._tr_tally(t,0,t.window[t.strstart-1]))&&U(t,!1),t.strstart++,t.lookahead--,0===t.strm.avail_out)return A}else t.match_available=1,t.strstart++,t.lookahead--}return t.match_available&&(i=h._tr_tally(t,0,t.window[t.strstart-1]),t.match_available=0),t.insert=t.strstart<x-1?t.strstart:x-1,e===f?(U(t,!0),0===t.strm.avail_out?R:C):t.last_lit&&(U(t,!1),0===t.strm.avail_out)?A:Z}function M(t,e,a,i,n){this.good_length=t,this.max_lazy=e,this.nice_length=a,this.max_chain=i,this.func=n}function P(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=p,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new _.Buf16(2*k),this.dyn_dtree=new _.Buf16(2*(2*s+1)),this.bl_tree=new _.Buf16(2*(2*o+1)),D(this.dyn_ltree),D(this.dyn_dtree),D(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new _.Buf16(y+1),this.heap=new _.Buf16(2*r+1),D(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new _.Buf16(2*r+1),D(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function Y(t){var e;return t&&t.state?(t.total_in=t.total_out=0,t.data_type=n,(e=t.state).pending=0,e.pending_out=0,e.wrap<0&&(e.wrap=-e.wrap),e.status=e.wrap?S:E,t.adler=2===e.wrap?0:1,e.last_flush=d,h._tr_init(e),b):N(t,g)}function q(t){var e,a=Y(t);return a===b&&((e=t.state).window_size=2*e.w_size,D(e.head),e.max_lazy_match=l[e.level].max_lazy,e.good_match=l[e.level].good_length,e.nice_match=l[e.level].nice_length,e.max_chain_length=l[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=x-1,e.match_available=0,e.ins_h=0),a}function G(t,e,a,i,n,r){if(!t)return g;var s=1;if(e===m&&(e=6),i<0?(s=0,i=-i):15<i&&(s=2,i-=16),n<1||v<n||a!==p||i<8||15<i||e<0||9<e||r<0||w<r)return N(t,g);8===i&&(i=9);var o=new P;return(t.state=o).strm=t,o.wrap=s,o.gzhead=null,o.w_bits=i,o.w_size=1<<o.w_bits,o.w_mask=o.w_size-1,o.hash_bits=n+7,o.hash_size=1<<o.hash_bits,o.hash_mask=o.hash_size-1,o.hash_shift=~~((o.hash_bits+x-1)/x),o.window=new _.Buf8(2*o.w_size),o.head=new _.Buf16(o.hash_size),o.prev=new _.Buf16(o.w_size),o.lit_bufsize=1<<n+6,o.pending_buf_size=4*o.lit_bufsize,o.pending_buf=new _.Buf8(o.pending_buf_size),o.d_buf=1*o.lit_bufsize,o.l_buf=3*o.lit_bufsize,o.level=e,o.strategy=r,o.method=a,q(t)}l=[new M(0,0,0,0,function(t,e){var a=65535;for(a>t.pending_buf_size-5&&(a=t.pending_buf_size-5);;){if(t.lookahead<=1){if(H(t),0===t.lookahead&&e===d)return A;if(0===t.lookahead)break}t.strstart+=t.lookahead,t.lookahead=0;var i=t.block_start+a;if((0===t.strstart||t.strstart>=i)&&(t.lookahead=t.strstart-i,t.strstart=i,U(t,!1),0===t.strm.avail_out))return A;if(t.strstart-t.block_start>=t.w_size-B&&(U(t,!1),0===t.strm.avail_out))return A}return t.insert=0,e===f?(U(t,!0),0===t.strm.avail_out?R:C):(t.strstart>t.block_start&&(U(t,!1),t.strm.avail_out),A)}),new M(4,4,8,4,j),new M(4,5,16,8,j),new M(4,6,32,32,j),new M(4,4,16,16,K),new M(8,16,32,32,K),new M(8,16,128,128,K),new M(8,32,128,256,K),new M(32,128,258,1024,K),new M(32,258,258,4096,K)],a.deflateInit=function(t,e){return G(t,e,p,15,8,0)},a.deflateInit2=G,a.deflateReset=q,a.deflateResetKeep=Y,a.deflateSetHeader=function(t,e){return t&&t.state?2!==t.state.wrap?g:(t.state.gzhead=e,b):g},a.deflate=function(t,e){var a,i,n,r;if(!t||!t.state||5<e||e<0)return t?N(t,g):g;if(i=t.state,!t.output||!t.input&&0!==t.avail_in||666===i.status&&e!==f)return N(t,0===t.avail_out?-5:g);if(i.strm=t,a=i.last_flush,i.last_flush=e,i.status===S)if(2===i.wrap)t.adler=0,T(i,31),T(i,139),T(i,8),i.gzhead?(T(i,(i.gzhead.text?1:0)+(i.gzhead.hcrc?2:0)+(i.gzhead.extra?4:0)+(i.gzhead.name?8:0)+(i.gzhead.comment?16:0)),T(i,255&i.gzhead.time),T(i,i.gzhead.time>>8&255),T(i,i.gzhead.time>>16&255),T(i,i.gzhead.time>>24&255),T(i,9===i.level?2:2<=i.strategy||i.level<2?4:0),T(i,255&i.gzhead.os),i.gzhead.extra&&i.gzhead.extra.length&&(T(i,255&i.gzhead.extra.length),T(i,i.gzhead.extra.length>>8&255)),i.gzhead.hcrc&&(t.adler=c(t.adler,i.pending_buf,i.pending,0)),i.gzindex=0,i.status=69):(T(i,0),T(i,0),T(i,0),T(i,0),T(i,0),T(i,9===i.level?2:2<=i.strategy||i.level<2?4:0),T(i,3),i.status=E);else{var s=p+(i.w_bits-8<<4)<<8;s|=(2<=i.strategy||i.level<2?0:i.level<6?1:6===i.level?2:3)<<6,0!==i.strstart&&(s|=32),s+=31-s%31,i.status=E,F(i,s),0!==i.strstart&&(F(i,t.adler>>>16),F(i,65535&t.adler)),t.adler=1}if(69===i.status)if(i.gzhead.extra){for(n=i.pending;i.gzindex<(65535&i.gzhead.extra.length)&&(i.pending!==i.pending_buf_size||(i.gzhead.hcrc&&i.pending>n&&(t.adler=c(t.adler,i.pending_buf,i.pending-n,n)),I(t),n=i.pending,i.pending!==i.pending_buf_size));)T(i,255&i.gzhead.extra[i.gzindex]),i.gzindex++;i.gzhead.hcrc&&i.pending>n&&(t.adler=c(t.adler,i.pending_buf,i.pending-n,n)),i.gzindex===i.gzhead.extra.length&&(i.gzindex=0,i.status=73)}else i.status=73;if(73===i.status)if(i.gzhead.name){n=i.pending;do{if(i.pending===i.pending_buf_size&&(i.gzhead.hcrc&&i.pending>n&&(t.adler=c(t.adler,i.pending_buf,i.pending-n,n)),I(t),n=i.pending,i.pending===i.pending_buf_size)){r=1;break}T(i,r=i.gzindex<i.gzhead.name.length?255&i.gzhead.name.charCodeAt(i.gzindex++):0)}while(0!==r);i.gzhead.hcrc&&i.pending>n&&(t.adler=c(t.adler,i.pending_buf,i.pending-n,n)),0===r&&(i.gzindex=0,i.status=91)}else i.status=91;if(91===i.status)if(i.gzhead.comment){n=i.pending;do{if(i.pending===i.pending_buf_size&&(i.gzhead.hcrc&&i.pending>n&&(t.adler=c(t.adler,i.pending_buf,i.pending-n,n)),I(t),n=i.pending,i.pending===i.pending_buf_size)){r=1;break}T(i,r=i.gzindex<i.gzhead.comment.length?255&i.gzhead.comment.charCodeAt(i.gzindex++):0)}while(0!==r);i.gzhead.hcrc&&i.pending>n&&(t.adler=c(t.adler,i.pending_buf,i.pending-n,n)),0===r&&(i.status=103)}else i.status=103;if(103===i.status&&(i.gzhead.hcrc?(i.pending+2>i.pending_buf_size&&I(t),i.pending+2<=i.pending_buf_size&&(T(i,255&t.adler),T(i,t.adler>>8&255),t.adler=0,i.status=E)):i.status=E),0!==i.pending){if(I(t),0===t.avail_out)return i.last_flush=-1,b}else if(0===t.avail_in&&O(e)<=O(a)&&e!==f)return N(t,-5);if(666===i.status&&0!==t.avail_in)return N(t,-5);if(0!==t.avail_in||0!==i.lookahead||e!==d&&666!==i.status){var o=2===i.strategy?function(t,e){for(var a;;){if(0===t.lookahead&&(H(t),0===t.lookahead)){if(e===d)return A;break}if(t.match_length=0,a=h._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++,a&&(U(t,!1),0===t.strm.avail_out))return A}return t.insert=0,e===f?(U(t,!0),0===t.strm.avail_out?R:C):t.last_lit&&(U(t,!1),0===t.strm.avail_out)?A:Z}(i,e):3===i.strategy?function(t,e){for(var a,i,n,r,s=t.window;;){if(t.lookahead<=z){if(H(t),t.lookahead<=z&&e===d)return A;if(0===t.lookahead)break}if(t.match_length=0,t.lookahead>=x&&0<t.strstart&&(i=s[n=t.strstart-1])===s[++n]&&i===s[++n]&&i===s[++n]){r=t.strstart+z;do{}while(i===s[++n]&&i===s[++n]&&i===s[++n]&&i===s[++n]&&i===s[++n]&&i===s[++n]&&i===s[++n]&&i===s[++n]&&n<r);t.match_length=z-(r-n),t.match_length>t.lookahead&&(t.match_length=t.lookahead)}if(t.match_length>=x?(a=h._tr_tally(t,1,t.match_length-x),t.lookahead-=t.match_length,t.strstart+=t.match_length,t.match_length=0):(a=h._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++),a&&(U(t,!1),0===t.strm.avail_out))return A}return t.insert=0,e===f?(U(t,!0),0===t.strm.avail_out?R:C):t.last_lit&&(U(t,!1),0===t.strm.avail_out)?A:Z}(i,e):l[i.level].func(i,e);if(o!==R&&o!==C||(i.status=666),o===A||o===R)return 0===t.avail_out&&(i.last_flush=-1),b;if(o===Z&&(1===e?h._tr_align(i):5!==e&&(h._tr_stored_block(i,0,0,!1),3===e&&(D(i.head),0===i.lookahead&&(i.strstart=0,i.block_start=0,i.insert=0))),I(t),0===t.avail_out))return i.last_flush=-1,b}return e!==f?b:i.wrap<=0?1:(2===i.wrap?(T(i,255&t.adler),T(i,t.adler>>8&255),T(i,t.adler>>16&255),T(i,t.adler>>24&255),T(i,255&t.total_in),T(i,t.total_in>>8&255),T(i,t.total_in>>16&255),T(i,t.total_in>>24&255)):(F(i,t.adler>>>16),F(i,65535&t.adler)),I(t),0<i.wrap&&(i.wrap=-i.wrap),0!==i.pending?b:1)},a.deflateEnd=function(t){var e;return t&&t.state?(e=t.state.status)!==S&&69!==e&&73!==e&&91!==e&&103!==e&&e!==E&&666!==e?N(t,g):(t.state=null,e===E?N(t,-3):b):g},a.deflateSetDictionary=function(t,e){var a,i,n,r,s,o,l,h,d=e.length;if(!t||!t.state)return g;if(2===(r=(a=t.state).wrap)||1===r&&a.status!==S||a.lookahead)return g;for(1===r&&(t.adler=u(t.adler,e,d,0)),a.wrap=0,d>=a.w_size&&(0===r&&(D(a.head),a.strstart=0,a.block_start=0,a.insert=0),h=new _.Buf8(a.w_size),_.arraySet(h,e,d-a.w_size,a.w_size,0),e=h,d=a.w_size),s=t.avail_in,o=t.next_in,l=t.input,t.avail_in=d,t.next_in=0,t.input=e,H(a);a.lookahead>=x;){for(i=a.strstart,n=a.lookahead-(x-1);a.ins_h=(a.ins_h<<a.hash_shift^a.window[i+x-1])&a.hash_mask,a.prev[i&a.w_mask]=a.head[a.ins_h],a.head[a.ins_h]=i,i++,--n;);a.strstart=i,a.lookahead=x-1,H(a)}return a.strstart+=a.lookahead,a.block_start=a.strstart,a.insert=a.lookahead,a.lookahead=0,a.match_length=a.prev_length=x-1,a.match_available=0,t.next_in=o,t.input=l,t.avail_in=s,a.wrap=r,b},a.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":3,"./adler32":5,"./crc32":7,"./messages":13,"./trees":14}],9:[function(t,e,a){"use strict";e.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],10:[function(t,e,a){"use strict";e.exports=function(t,e){var a,i,n,r,s,o,l,h,d,f,_,u,c,b,g,m,w,p,v,k,y,x,z,B,S;a=t.state,i=t.next_in,B=t.input,n=i+(t.avail_in-5),r=t.next_out,S=t.output,s=r-(e-t.avail_out),o=r+(t.avail_out-257),l=a.dmax,h=a.wsize,d=a.whave,f=a.wnext,_=a.window,u=a.hold,c=a.bits,b=a.lencode,g=a.distcode,m=(1<<a.lenbits)-1,w=(1<<a.distbits)-1;t:do{c<15&&(u+=B[i++]<<c,c+=8,u+=B[i++]<<c,c+=8),p=b[u&m];e:for(;;){if(u>>>=v=p>>>24,c-=v,0===(v=p>>>16&255))S[r++]=65535&p;else{if(!(16&v)){if(0==(64&v)){p=b[(65535&p)+(u&(1<<v)-1)];continue e}if(32&v){a.mode=12;break t}t.msg="invalid literal/length code",a.mode=30;break t}k=65535&p,(v&=15)&&(c<v&&(u+=B[i++]<<c,c+=8),k+=u&(1<<v)-1,u>>>=v,c-=v),c<15&&(u+=B[i++]<<c,c+=8,u+=B[i++]<<c,c+=8),p=g[u&w];a:for(;;){if(u>>>=v=p>>>24,c-=v,!(16&(v=p>>>16&255))){if(0==(64&v)){p=g[(65535&p)+(u&(1<<v)-1)];continue a}t.msg="invalid distance code",a.mode=30;break t}if(y=65535&p,c<(v&=15)&&(u+=B[i++]<<c,(c+=8)<v&&(u+=B[i++]<<c,c+=8)),l<(y+=u&(1<<v)-1)){t.msg="invalid distance too far back",a.mode=30;break t}if(u>>>=v,c-=v,(v=r-s)<y){if(d<(v=y-v)&&a.sane){t.msg="invalid distance too far back",a.mode=30;break t}if(z=_,(x=0)===f){if(x+=h-v,v<k){for(k-=v;S[r++]=_[x++],--v;);x=r-y,z=S}}else if(f<v){if(x+=h+f-v,(v-=f)<k){for(k-=v;S[r++]=_[x++],--v;);if(x=0,f<k){for(k-=v=f;S[r++]=_[x++],--v;);x=r-y,z=S}}}else if(x+=f-v,v<k){for(k-=v;S[r++]=_[x++],--v;);x=r-y,z=S}for(;2<k;)S[r++]=z[x++],S[r++]=z[x++],S[r++]=z[x++],k-=3;k&&(S[r++]=z[x++],1<k&&(S[r++]=z[x++]))}else{for(x=r-y;S[r++]=S[x++],S[r++]=S[x++],S[r++]=S[x++],2<(k-=3););k&&(S[r++]=S[x++],1<k&&(S[r++]=S[x++]))}break}}break}}while(i<n&&r<o);i-=k=c>>3,u&=(1<<(c-=k<<3))-1,t.next_in=i,t.next_out=r,t.avail_in=i<n?n-i+5:5-(i-n),t.avail_out=r<o?o-r+257:257-(r-o),a.hold=u,a.bits=c}},{}],11:[function(t,e,a){"use strict";var Z=t("../utils/common"),R=t("./adler32"),C=t("./crc32"),N=t("./inffast"),O=t("./inftrees"),D=1,I=2,U=0,T=-2,F=1,i=852,n=592;function L(t){return(t>>>24&255)+(t>>>8&65280)+((65280&t)<<8)+((255&t)<<24)}function r(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new Z.Buf16(320),this.work=new Z.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function s(t){var e;return t&&t.state?(e=t.state,t.total_in=t.total_out=e.total=0,t.msg="",e.wrap&&(t.adler=1&e.wrap),e.mode=F,e.last=0,e.havedict=0,e.dmax=32768,e.head=null,e.hold=0,e.bits=0,e.lencode=e.lendyn=new Z.Buf32(i),e.distcode=e.distdyn=new Z.Buf32(n),e.sane=1,e.back=-1,U):T}function o(t){var e;return t&&t.state?((e=t.state).wsize=0,e.whave=0,e.wnext=0,s(t)):T}function l(t,e){var a,i;return t&&t.state?(i=t.state,e<0?(a=0,e=-e):(a=1+(e>>4),e<48&&(e&=15)),e&&(e<8||15<e)?T:(null!==i.window&&i.wbits!==e&&(i.window=null),i.wrap=a,i.wbits=e,o(t))):T}function h(t,e){var a,i;return t?(i=new r,(t.state=i).window=null,(a=l(t,e))!==U&&(t.state=null),a):T}var d,f,_=!0;function H(t){if(_){var e;for(d=new Z.Buf32(512),f=new Z.Buf32(32),e=0;e<144;)t.lens[e++]=8;for(;e<256;)t.lens[e++]=9;for(;e<280;)t.lens[e++]=7;for(;e<288;)t.lens[e++]=8;for(O(D,t.lens,0,288,d,0,t.work,{bits:9}),e=0;e<32;)t.lens[e++]=5;O(I,t.lens,0,32,f,0,t.work,{bits:5}),_=!1}t.lencode=d,t.lenbits=9,t.distcode=f,t.distbits=5}function j(t,e,a,i){var n,r=t.state;return null===r.window&&(r.wsize=1<<r.wbits,r.wnext=0,r.whave=0,r.window=new Z.Buf8(r.wsize)),i>=r.wsize?(Z.arraySet(r.window,e,a-r.wsize,r.wsize,0),r.wnext=0,r.whave=r.wsize):(i<(n=r.wsize-r.wnext)&&(n=i),Z.arraySet(r.window,e,a-i,n,r.wnext),(i-=n)?(Z.arraySet(r.window,e,a-i,i,0),r.wnext=i,r.whave=r.wsize):(r.wnext+=n,r.wnext===r.wsize&&(r.wnext=0),r.whave<r.wsize&&(r.whave+=n))),0}a.inflateReset=o,a.inflateReset2=l,a.inflateResetKeep=s,a.inflateInit=function(t){return h(t,15)},a.inflateInit2=h,a.inflate=function(t,e){var a,i,n,r,s,o,l,h,d,f,_,u,c,b,g,m,w,p,v,k,y,x,z,B,S=0,E=new Z.Buf8(4),A=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!t||!t.state||!t.output||!t.input&&0!==t.avail_in)return T;12===(a=t.state).mode&&(a.mode=13),s=t.next_out,n=t.output,l=t.avail_out,r=t.next_in,i=t.input,o=t.avail_in,h=a.hold,d=a.bits,f=o,_=l,x=U;t:for(;;)switch(a.mode){case F:if(0===a.wrap){a.mode=13;break}for(;d<16;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}if(2&a.wrap&&35615===h){E[a.check=0]=255&h,E[1]=h>>>8&255,a.check=C(a.check,E,2,0),d=h=0,a.mode=2;break}if(a.flags=0,a.head&&(a.head.done=!1),!(1&a.wrap)||(((255&h)<<8)+(h>>8))%31){t.msg="incorrect header check",a.mode=30;break}if(8!=(15&h)){t.msg="unknown compression method",a.mode=30;break}if(d-=4,y=8+(15&(h>>>=4)),0===a.wbits)a.wbits=y;else if(y>a.wbits){t.msg="invalid window size",a.mode=30;break}a.dmax=1<<y,t.adler=a.check=1,a.mode=512&h?10:12,d=h=0;break;case 2:for(;d<16;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}if(a.flags=h,8!=(255&a.flags)){t.msg="unknown compression method",a.mode=30;break}if(57344&a.flags){t.msg="unknown header flags set",a.mode=30;break}a.head&&(a.head.text=h>>8&1),512&a.flags&&(E[0]=255&h,E[1]=h>>>8&255,a.check=C(a.check,E,2,0)),d=h=0,a.mode=3;case 3:for(;d<32;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}a.head&&(a.head.time=h),512&a.flags&&(E[0]=255&h,E[1]=h>>>8&255,E[2]=h>>>16&255,E[3]=h>>>24&255,a.check=C(a.check,E,4,0)),d=h=0,a.mode=4;case 4:for(;d<16;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}a.head&&(a.head.xflags=255&h,a.head.os=h>>8),512&a.flags&&(E[0]=255&h,E[1]=h>>>8&255,a.check=C(a.check,E,2,0)),d=h=0,a.mode=5;case 5:if(1024&a.flags){for(;d<16;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}a.length=h,a.head&&(a.head.extra_len=h),512&a.flags&&(E[0]=255&h,E[1]=h>>>8&255,a.check=C(a.check,E,2,0)),d=h=0}else a.head&&(a.head.extra=null);a.mode=6;case 6:if(1024&a.flags&&(o<(u=a.length)&&(u=o),u&&(a.head&&(y=a.head.extra_len-a.length,a.head.extra||(a.head.extra=new Array(a.head.extra_len)),Z.arraySet(a.head.extra,i,r,u,y)),512&a.flags&&(a.check=C(a.check,i,u,r)),o-=u,r+=u,a.length-=u),a.length))break t;a.length=0,a.mode=7;case 7:if(2048&a.flags){if(0===o)break t;for(u=0;y=i[r+u++],a.head&&y&&a.length<65536&&(a.head.name+=String.fromCharCode(y)),y&&u<o;);if(512&a.flags&&(a.check=C(a.check,i,u,r)),o-=u,r+=u,y)break t}else a.head&&(a.head.name=null);a.length=0,a.mode=8;case 8:if(4096&a.flags){if(0===o)break t;for(u=0;y=i[r+u++],a.head&&y&&a.length<65536&&(a.head.comment+=String.fromCharCode(y)),y&&u<o;);if(512&a.flags&&(a.check=C(a.check,i,u,r)),o-=u,r+=u,y)break t}else a.head&&(a.head.comment=null);a.mode=9;case 9:if(512&a.flags){for(;d<16;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}if(h!==(65535&a.check)){t.msg="header crc mismatch",a.mode=30;break}d=h=0}a.head&&(a.head.hcrc=a.flags>>9&1,a.head.done=!0),t.adler=a.check=0,a.mode=12;break;case 10:for(;d<32;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}t.adler=a.check=L(h),d=h=0,a.mode=11;case 11:if(0===a.havedict)return t.next_out=s,t.avail_out=l,t.next_in=r,t.avail_in=o,a.hold=h,a.bits=d,2;t.adler=a.check=1,a.mode=12;case 12:if(5===e||6===e)break t;case 13:if(a.last){h>>>=7&d,d-=7&d,a.mode=27;break}for(;d<3;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}switch(a.last=1&h,d-=1,3&(h>>>=1)){case 0:a.mode=14;break;case 1:if(H(a),a.mode=20,6!==e)break;h>>>=2,d-=2;break t;case 2:a.mode=17;break;case 3:t.msg="invalid block type",a.mode=30}h>>>=2,d-=2;break;case 14:for(h>>>=7&d,d-=7&d;d<32;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}if((65535&h)!=(h>>>16^65535)){t.msg="invalid stored block lengths",a.mode=30;break}if(a.length=65535&h,d=h=0,a.mode=15,6===e)break t;case 15:a.mode=16;case 16:if(u=a.length){if(o<u&&(u=o),l<u&&(u=l),0===u)break t;Z.arraySet(n,i,r,u,s),o-=u,r+=u,l-=u,s+=u,a.length-=u;break}a.mode=12;break;case 17:for(;d<14;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}if(a.nlen=257+(31&h),h>>>=5,d-=5,a.ndist=1+(31&h),h>>>=5,d-=5,a.ncode=4+(15&h),h>>>=4,d-=4,286<a.nlen||30<a.ndist){t.msg="too many length or distance symbols",a.mode=30;break}a.have=0,a.mode=18;case 18:for(;a.have<a.ncode;){for(;d<3;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}a.lens[A[a.have++]]=7&h,h>>>=3,d-=3}for(;a.have<19;)a.lens[A[a.have++]]=0;if(a.lencode=a.lendyn,a.lenbits=7,z={bits:a.lenbits},x=O(0,a.lens,0,19,a.lencode,0,a.work,z),a.lenbits=z.bits,x){t.msg="invalid code lengths set",a.mode=30;break}a.have=0,a.mode=19;case 19:for(;a.have<a.nlen+a.ndist;){for(;m=(S=a.lencode[h&(1<<a.lenbits)-1])>>>16&255,w=65535&S,!((g=S>>>24)<=d);){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}if(w<16)h>>>=g,d-=g,a.lens[a.have++]=w;else{if(16===w){for(B=g+2;d<B;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}if(h>>>=g,d-=g,0===a.have){t.msg="invalid bit length repeat",a.mode=30;break}y=a.lens[a.have-1],u=3+(3&h),h>>>=2,d-=2}else if(17===w){for(B=g+3;d<B;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}d-=g,y=0,u=3+(7&(h>>>=g)),h>>>=3,d-=3}else{for(B=g+7;d<B;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}d-=g,y=0,u=11+(127&(h>>>=g)),h>>>=7,d-=7}if(a.have+u>a.nlen+a.ndist){t.msg="invalid bit length repeat",a.mode=30;break}for(;u--;)a.lens[a.have++]=y}}if(30===a.mode)break;if(0===a.lens[256]){t.msg="invalid code -- missing end-of-block",a.mode=30;break}if(a.lenbits=9,z={bits:a.lenbits},x=O(D,a.lens,0,a.nlen,a.lencode,0,a.work,z),a.lenbits=z.bits,x){t.msg="invalid literal/lengths set",a.mode=30;break}if(a.distbits=6,a.distcode=a.distdyn,z={bits:a.distbits},x=O(I,a.lens,a.nlen,a.ndist,a.distcode,0,a.work,z),a.distbits=z.bits,x){t.msg="invalid distances set",a.mode=30;break}if(a.mode=20,6===e)break t;case 20:a.mode=21;case 21:if(6<=o&&258<=l){t.next_out=s,t.avail_out=l,t.next_in=r,t.avail_in=o,a.hold=h,a.bits=d,N(t,_),s=t.next_out,n=t.output,l=t.avail_out,r=t.next_in,i=t.input,o=t.avail_in,h=a.hold,d=a.bits,12===a.mode&&(a.back=-1);break}for(a.back=0;m=(S=a.lencode[h&(1<<a.lenbits)-1])>>>16&255,w=65535&S,!((g=S>>>24)<=d);){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}if(m&&0==(240&m)){for(p=g,v=m,k=w;m=(S=a.lencode[k+((h&(1<<p+v)-1)>>p)])>>>16&255,w=65535&S,!(p+(g=S>>>24)<=d);){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}h>>>=p,d-=p,a.back+=p}if(h>>>=g,d-=g,a.back+=g,a.length=w,0===m){a.mode=26;break}if(32&m){a.back=-1,a.mode=12;break}if(64&m){t.msg="invalid literal/length code",a.mode=30;break}a.extra=15&m,a.mode=22;case 22:if(a.extra){for(B=a.extra;d<B;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}a.length+=h&(1<<a.extra)-1,h>>>=a.extra,d-=a.extra,a.back+=a.extra}a.was=a.length,a.mode=23;case 23:for(;m=(S=a.distcode[h&(1<<a.distbits)-1])>>>16&255,w=65535&S,!((g=S>>>24)<=d);){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}if(0==(240&m)){for(p=g,v=m,k=w;m=(S=a.distcode[k+((h&(1<<p+v)-1)>>p)])>>>16&255,w=65535&S,!(p+(g=S>>>24)<=d);){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}h>>>=p,d-=p,a.back+=p}if(h>>>=g,d-=g,a.back+=g,64&m){t.msg="invalid distance code",a.mode=30;break}a.offset=w,a.extra=15&m,a.mode=24;case 24:if(a.extra){for(B=a.extra;d<B;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}a.offset+=h&(1<<a.extra)-1,h>>>=a.extra,d-=a.extra,a.back+=a.extra}if(a.offset>a.dmax){t.msg="invalid distance too far back",a.mode=30;break}a.mode=25;case 25:if(0===l)break t;if(u=_-l,a.offset>u){if((u=a.offset-u)>a.whave&&a.sane){t.msg="invalid distance too far back",a.mode=30;break}u>a.wnext?(u-=a.wnext,c=a.wsize-u):c=a.wnext-u,u>a.length&&(u=a.length),b=a.window}else b=n,c=s-a.offset,u=a.length;for(l<u&&(u=l),l-=u,a.length-=u;n[s++]=b[c++],--u;);0===a.length&&(a.mode=21);break;case 26:if(0===l)break t;n[s++]=a.length,l--,a.mode=21;break;case 27:if(a.wrap){for(;d<32;){if(0===o)break t;o--,h|=i[r++]<<d,d+=8}if(_-=l,t.total_out+=_,a.total+=_,_&&(t.adler=a.check=a.flags?C(a.check,n,_,s-_):R(a.check,n,_,s-_)),_=l,(a.flags?h:L(h))!==a.check){t.msg="incorrect data check",a.mode=30;break}d=h=0}a.mode=28;case 28:if(a.wrap&&a.flags){for(;d<32;){if(0===o)break t;o--,h+=i[r++]<<d,d+=8}if(h!==(4294967295&a.total)){t.msg="incorrect length check",a.mode=30;break}d=h=0}a.mode=29;case 29:x=1;break t;case 30:x=-3;break t;case 31:return-4;case 32:default:return T}return t.next_out=s,t.avail_out=l,t.next_in=r,t.avail_in=o,a.hold=h,a.bits=d,(a.wsize||_!==t.avail_out&&a.mode<30&&(a.mode<27||4!==e))&&j(t,t.output,t.next_out,_-t.avail_out)?(a.mode=31,-4):(f-=t.avail_in,_-=t.avail_out,t.total_in+=f,t.total_out+=_,a.total+=_,a.wrap&&_&&(t.adler=a.check=a.flags?C(a.check,n,_,t.next_out-_):R(a.check,n,_,t.next_out-_)),t.data_type=a.bits+(a.last?64:0)+(12===a.mode?128:0)+(20===a.mode||15===a.mode?256:0),(0===f&&0===_||4===e)&&x===U&&(x=-5),x)},a.inflateEnd=function(t){if(!t||!t.state)return T;var e=t.state;return e.window&&(e.window=null),t.state=null,U},a.inflateGetHeader=function(t,e){var a;return t&&t.state?0==(2&(a=t.state).wrap)?T:((a.head=e).done=!1,U):T},a.inflateSetDictionary=function(t,e){var a,i=e.length;return t&&t.state?0!==(a=t.state).wrap&&11!==a.mode?T:11===a.mode&&R(1,e,i,0)!==a.check?-3:j(t,e,i,i)?(a.mode=31,-4):(a.havedict=1,U):T},a.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":3,"./adler32":5,"./crc32":7,"./inffast":10,"./inftrees":12}],12:[function(t,e,a){"use strict";var D=t("../utils/common"),I=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],U=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],T=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],F=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];e.exports=function(t,e,a,i,n,r,s,o){var l,h,d,f,_,u,c,b,g,m=o.bits,w=0,p=0,v=0,k=0,y=0,x=0,z=0,B=0,S=0,E=0,A=null,Z=0,R=new D.Buf16(16),C=new D.Buf16(16),N=null,O=0;for(w=0;w<=15;w++)R[w]=0;for(p=0;p<i;p++)R[e[a+p]]++;for(y=m,k=15;1<=k&&0===R[k];k--);if(k<y&&(y=k),0===k)return n[r++]=20971520,n[r++]=20971520,o.bits=1,0;for(v=1;v<k&&0===R[v];v++);for(y<v&&(y=v),w=B=1;w<=15;w++)if(B<<=1,(B-=R[w])<0)return-1;if(0<B&&(0===t||1!==k))return-1;for(C[1]=0,w=1;w<15;w++)C[w+1]=C[w]+R[w];for(p=0;p<i;p++)0!==e[a+p]&&(s[C[e[a+p]]++]=p);if(0===t?(A=N=s,u=19):1===t?(A=I,Z-=257,N=U,O-=257,u=256):(A=T,N=F,u=-1),w=v,_=r,z=p=E=0,d=-1,f=(S=1<<(x=y))-1,1===t&&852<S||2===t&&592<S)return 1;for(;;){for(c=w-z,s[p]<u?(b=0,g=s[p]):s[p]>u?(b=N[O+s[p]],g=A[Z+s[p]]):(b=96,g=0),l=1<<w-z,v=h=1<<x;n[_+(E>>z)+(h-=l)]=c<<24|b<<16|g|0,0!==h;);for(l=1<<w-1;E&l;)l>>=1;if(0!==l?(E&=l-1,E+=l):E=0,p++,0==--R[w]){if(w===k)break;w=e[a+s[p]]}if(y<w&&(E&f)!==d){for(0===z&&(z=y),_+=v,B=1<<(x=w-z);x+z<k&&!((B-=R[x+z])<=0);)x++,B<<=1;if(S+=1<<x,1===t&&852<S||2===t&&592<S)return 1;n[d=E&f]=y<<24|x<<16|_-r|0}}return 0!==E&&(n[_+E]=w-z<<24|64<<16|0),o.bits=y,0}},{"../utils/common":3}],13:[function(t,e,a){"use strict";e.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],14:[function(t,e,a){"use strict";var l=t("../utils/common"),o=0,h=1;function i(t){for(var e=t.length;0<=--e;)t[e]=0}var d=0,s=29,f=256,_=f+1+s,u=30,c=19,g=2*_+1,m=15,n=16,b=7,w=256,p=16,v=17,k=18,y=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],x=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],z=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],B=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],S=new Array(2*(_+2));i(S);var E=new Array(2*u);i(E);var A=new Array(512);i(A);var Z=new Array(256);i(Z);var R=new Array(s);i(R);var C,N,O,D=new Array(u);function I(t,e,a,i,n){this.static_tree=t,this.extra_bits=e,this.extra_base=a,this.elems=i,this.max_length=n,this.has_stree=t&&t.length}function r(t,e){this.dyn_tree=t,this.max_code=0,this.stat_desc=e}function U(t){return t<256?A[t]:A[256+(t>>>7)]}function T(t,e){t.pending_buf[t.pending++]=255&e,t.pending_buf[t.pending++]=e>>>8&255}function F(t,e,a){t.bi_valid>n-a?(t.bi_buf|=e<<t.bi_valid&65535,T(t,t.bi_buf),t.bi_buf=e>>n-t.bi_valid,t.bi_valid+=a-n):(t.bi_buf|=e<<t.bi_valid&65535,t.bi_valid+=a)}function L(t,e,a){F(t,a[2*e],a[2*e+1])}function H(t,e){for(var a=0;a|=1&t,t>>>=1,a<<=1,0<--e;);return a>>>1}function j(t,e,a){var i,n,r=new Array(m+1),s=0;for(i=1;i<=m;i++)r[i]=s=s+a[i-1]<<1;for(n=0;n<=e;n++){var o=t[2*n+1];0!==o&&(t[2*n]=H(r[o]++,o))}}function K(t){var e;for(e=0;e<_;e++)t.dyn_ltree[2*e]=0;for(e=0;e<u;e++)t.dyn_dtree[2*e]=0;for(e=0;e<c;e++)t.bl_tree[2*e]=0;t.dyn_ltree[2*w]=1,t.opt_len=t.static_len=0,t.last_lit=t.matches=0}function M(t){8<t.bi_valid?T(t,t.bi_buf):0<t.bi_valid&&(t.pending_buf[t.pending++]=t.bi_buf),t.bi_buf=0,t.bi_valid=0}function P(t,e,a,i){var n=2*e,r=2*a;return t[n]<t[r]||t[n]===t[r]&&i[e]<=i[a]}function Y(t,e,a){for(var i=t.heap[a],n=a<<1;n<=t.heap_len&&(n<t.heap_len&&P(e,t.heap[n+1],t.heap[n],t.depth)&&n++,!P(e,i,t.heap[n],t.depth));)t.heap[a]=t.heap[n],a=n,n<<=1;t.heap[a]=i}function q(t,e,a){var i,n,r,s,o=0;if(0!==t.last_lit)for(;i=t.pending_buf[t.d_buf+2*o]<<8|t.pending_buf[t.d_buf+2*o+1],n=t.pending_buf[t.l_buf+o],o++,0===i?L(t,n,e):(L(t,(r=Z[n])+f+1,e),0!==(s=y[r])&&F(t,n-=R[r],s),L(t,r=U(--i),a),0!==(s=x[r])&&F(t,i-=D[r],s)),o<t.last_lit;);L(t,w,e)}function G(t,e){var a,i,n,r=e.dyn_tree,s=e.stat_desc.static_tree,o=e.stat_desc.has_stree,l=e.stat_desc.elems,h=-1;for(t.heap_len=0,t.heap_max=g,a=0;a<l;a++)0!==r[2*a]?(t.heap[++t.heap_len]=h=a,t.depth[a]=0):r[2*a+1]=0;for(;t.heap_len<2;)r[2*(n=t.heap[++t.heap_len]=h<2?++h:0)]=1,t.depth[n]=0,t.opt_len--,o&&(t.static_len-=s[2*n+1]);for(e.max_code=h,a=t.heap_len>>1;1<=a;a--)Y(t,r,a);for(n=l;a=t.heap[1],t.heap[1]=t.heap[t.heap_len--],Y(t,r,1),i=t.heap[1],t.heap[--t.heap_max]=a,t.heap[--t.heap_max]=i,r[2*n]=r[2*a]+r[2*i],t.depth[n]=(t.depth[a]>=t.depth[i]?t.depth[a]:t.depth[i])+1,r[2*a+1]=r[2*i+1]=n,t.heap[1]=n++,Y(t,r,1),2<=t.heap_len;);t.heap[--t.heap_max]=t.heap[1],function(t,e){var a,i,n,r,s,o,l=e.dyn_tree,h=e.max_code,d=e.stat_desc.static_tree,f=e.stat_desc.has_stree,_=e.stat_desc.extra_bits,u=e.stat_desc.extra_base,c=e.stat_desc.max_length,b=0;for(r=0;r<=m;r++)t.bl_count[r]=0;for(l[2*t.heap[t.heap_max]+1]=0,a=t.heap_max+1;a<g;a++)c<(r=l[2*l[2*(i=t.heap[a])+1]+1]+1)&&(r=c,b++),l[2*i+1]=r,h<i||(t.bl_count[r]++,s=0,u<=i&&(s=_[i-u]),o=l[2*i],t.opt_len+=o*(r+s),f&&(t.static_len+=o*(d[2*i+1]+s)));if(0!==b){do{for(r=c-1;0===t.bl_count[r];)r--;t.bl_count[r]--,t.bl_count[r+1]+=2,t.bl_count[c]--,b-=2}while(0<b);for(r=c;0!==r;r--)for(i=t.bl_count[r];0!==i;)h<(n=t.heap[--a])||(l[2*n+1]!==r&&(t.opt_len+=(r-l[2*n+1])*l[2*n],l[2*n+1]=r),i--)}}(t,e),j(r,h,t.bl_count)}function X(t,e,a){var i,n,r=-1,s=e[1],o=0,l=7,h=4;for(0===s&&(l=138,h=3),e[2*(a+1)+1]=65535,i=0;i<=a;i++)n=s,s=e[2*(i+1)+1],++o<l&&n===s||(o<h?t.bl_tree[2*n]+=o:0!==n?(n!==r&&t.bl_tree[2*n]++,t.bl_tree[2*p]++):o<=10?t.bl_tree[2*v]++:t.bl_tree[2*k]++,r=n,(o=0)===s?(l=138,h=3):n===s?(l=6,h=3):(l=7,h=4))}function W(t,e,a){var i,n,r=-1,s=e[1],o=0,l=7,h=4;for(0===s&&(l=138,h=3),i=0;i<=a;i++)if(n=s,s=e[2*(i+1)+1],!(++o<l&&n===s)){if(o<h)for(;L(t,n,t.bl_tree),0!=--o;);else 0!==n?(n!==r&&(L(t,n,t.bl_tree),o--),L(t,p,t.bl_tree),F(t,o-3,2)):o<=10?(L(t,v,t.bl_tree),F(t,o-3,3)):(L(t,k,t.bl_tree),F(t,o-11,7));r=n,(o=0)===s?(l=138,h=3):n===s?(l=6,h=3):(l=7,h=4)}}i(D);var J=!1;function Q(t,e,a,i){var n,r,s,o;F(t,(d<<1)+(i?1:0),3),r=e,s=a,o=!0,M(n=t),o&&(T(n,s),T(n,~s)),l.arraySet(n.pending_buf,n.window,r,s,n.pending),n.pending+=s}a._tr_init=function(t){J||(function(){var t,e,a,i,n,r=new Array(m+1);for(i=a=0;i<s-1;i++)for(R[i]=a,t=0;t<1<<y[i];t++)Z[a++]=i;for(Z[a-1]=i,i=n=0;i<16;i++)for(D[i]=n,t=0;t<1<<x[i];t++)A[n++]=i;for(n>>=7;i<u;i++)for(D[i]=n<<7,t=0;t<1<<x[i]-7;t++)A[256+n++]=i;for(e=0;e<=m;e++)r[e]=0;for(t=0;t<=143;)S[2*t+1]=8,t++,r[8]++;for(;t<=255;)S[2*t+1]=9,t++,r[9]++;for(;t<=279;)S[2*t+1]=7,t++,r[7]++;for(;t<=287;)S[2*t+1]=8,t++,r[8]++;for(j(S,_+1,r),t=0;t<u;t++)E[2*t+1]=5,E[2*t]=H(t,5);C=new I(S,y,f+1,_,m),N=new I(E,x,0,u,m),O=new I(new Array(0),z,0,c,b)}(),J=!0),t.l_desc=new r(t.dyn_ltree,C),t.d_desc=new r(t.dyn_dtree,N),t.bl_desc=new r(t.bl_tree,O),t.bi_buf=0,t.bi_valid=0,K(t)},a._tr_stored_block=Q,a._tr_flush_block=function(t,e,a,i){var n,r,s=0;0<t.level?(2===t.strm.data_type&&(t.strm.data_type=function(t){var e,a=4093624447;for(e=0;e<=31;e++,a>>>=1)if(1&a&&0!==t.dyn_ltree[2*e])return o;if(0!==t.dyn_ltree[18]||0!==t.dyn_ltree[20]||0!==t.dyn_ltree[26])return h;for(e=32;e<f;e++)if(0!==t.dyn_ltree[2*e])return h;return o}(t)),G(t,t.l_desc),G(t,t.d_desc),s=function(t){var e;for(X(t,t.dyn_ltree,t.l_desc.max_code),X(t,t.dyn_dtree,t.d_desc.max_code),G(t,t.bl_desc),e=c-1;3<=e&&0===t.bl_tree[2*B[e]+1];e--);return t.opt_len+=3*(e+1)+5+5+4,e}(t),n=t.opt_len+3+7>>>3,(r=t.static_len+3+7>>>3)<=n&&(n=r)):n=r=a+5,a+4<=n&&-1!==e?Q(t,e,a,i):4===t.strategy||r===n?(F(t,2+(i?1:0),3),q(t,S,E)):(F(t,4+(i?1:0),3),function(t,e,a,i){var n;for(F(t,e-257,5),F(t,a-1,5),F(t,i-4,4),n=0;n<i;n++)F(t,t.bl_tree[2*B[n]+1],3);W(t,t.dyn_ltree,e-1),W(t,t.dyn_dtree,a-1)}(t,t.l_desc.max_code+1,t.d_desc.max_code+1,s+1),q(t,t.dyn_ltree,t.dyn_dtree)),K(t),i&&M(t)},a._tr_tally=function(t,e,a){return t.pending_buf[t.d_buf+2*t.last_lit]=e>>>8&255,t.pending_buf[t.d_buf+2*t.last_lit+1]=255&e,t.pending_buf[t.l_buf+t.last_lit]=255&a,t.last_lit++,0===e?t.dyn_ltree[2*a]++:(t.matches++,e--,t.dyn_ltree[2*(Z[a]+f+1)]++,t.dyn_dtree[2*U(e)]++),t.last_lit===t.lit_bufsize-1},a._tr_align=function(t){var e;F(t,2,3),L(t,w,S),16===(e=t).bi_valid?(T(e,e.bi_buf),e.bi_buf=0,e.bi_valid=0):8<=e.bi_valid&&(e.pending_buf[e.pending++]=255&e.bi_buf,e.bi_buf>>=8,e.bi_valid-=8)}},{"../utils/common":3}],15:[function(t,e,a){"use strict";e.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],"/":[function(t,e,a){"use strict";var i={};(0,t("./lib/utils/common").assign)(i,t("./lib/deflate"),t("./lib/inflate"),t("./lib/zlib/constants")),e.exports=i},{"./lib/deflate":1,"./lib/inflate":2,"./lib/utils/common":3,"./lib/zlib/constants":6}]},{},[])("/")});

/* Gen V: Campus Godolkin — Motor Jogável V1.3.2
 * Inclui:
 * - Ranking Oficial Completo (#1 ao #100) com Elenco Principal, 92 NPCs da Universidade e o Protagonista
 * - Aba "RANKING" no Menu Principal e no Drawer com filtros (Top 10, Perto de Você, Calouros, Todos #1–#100)
 * - Notificação instantânea na tela sempre que o jogador sobe ou desce no Ranking!
 */
(() => {
  'use strict';

  const DATA = window.GV_STORY;
  if (!DATA?.scenes) {
    document.getElementById('app').textContent = 'Erro ao carregar story.js. Verifique se todos os arquivos foram extraídos juntos.';
    return;
  }

  const SCENES = DATA.scenes;
  const ALL_CAST = DATA.cast;
  const CAST = ALL_CAST.slice(0,6);
  const newCast = ALL_CAST.slice(6);
  const root = document.getElementById('app');
  const SAVE_KEY = 'genv_godolkin_v03_slot_';

  const ARQUETIPOS = [{"id": "prodigio", "nome": "O Prodígio Ambicioso", "tag": "Reconhecimento", "desc": "Vantagem: Reconhecimento. Desafio: Pressão por resultados."}, {"id": "cetico", "nome": "O Rebelde", "tag": "Questionamento", "desc": "Vantagem: Questionamento. Desafio: Atritos com a diretoria."}, {"id": "estrategico", "nome": "O Estrategista", "tag": "Leitura de pistas", "desc": "Vantagem: Leitura de pistas. Desafio: Confiança conquistada aos poucos."}, {"id": "protetor", "nome": "O Protetor", "tag": "Cooperação", "desc": "Vantagem: Cooperação. Desafio: Dilemas de lealdade."}, {"id": "reservado", "nome": "O Forasteiro", "tag": "Observação", "desc": "Vantagem: Observação. Desafio: Integração gradual."}, {"id": "carismatico", "nome": "O Carismático", "tag": "Conexões sociais", "desc": "Vantagem: Conexões sociais. Desafio: Exposição pública."}, {"id": "idealista", "nome": "O Idealista", "tag": "Integridade", "desc": "Vantagem: Integridade. Desafio: Decepções institucionais."}];

  const PODERES = [
    {
      id: 'hemocinese',
      nome: 'Hemocinese (Controle Sanguíneo)',
      desc: 'Solidifica o próprio sangue em lâminas ou barreiras e detecta batimentos cardíacos à distância.',
      custo: 'Custo: consome energia e exige controle.'
    },
    {
      id: 'superforca',
      nome: 'Superforça & Invulnerabilidade',
      desc: 'Força física descomunal e resistência extrema a impactos pesados, quedas e disparos.',
      custo: 'Custo: Risco constante de destruir o ambiente ou revelar força excessiva.'
    },
    {
      id: 'tecnopatia',
      nome: 'Tecnopatia (Mimetismo Digital)',
      desc: 'Invade sistemas eletrônicos, câmeras, drones e servidores pelo toque ou proximidade.',
      custo: 'Custo: Sem vantagem física direta; vulnerável a sobrecargas elétricas.'
    },
    {
      id: 'telecinese',
      nome: 'Telecinese (Manipulação Cinética)',
      desc: 'Move, arremessa ou esmaga objetos e alvos à distância usando apenas a mente.',
      custo: 'Custo: Exige Controle alto; emoções fortes causam ondas de choque acidentais.'
    },
    {
      id: 'troca_corpo',
      nome: 'Troca de Corpo / Fluidez',
      desc: 'Alterna entre uma forma densa ultra-resistente e outra forma ágil de alta mobilidade.',
      custo: 'Custo: Alto desgaste metabólico e dificuldade de estabilizar transições sob estresse.'
    }
  ];

  PODERES.push(...[{"id": "eletrocinese", "nome": "Eletrocinese", "desc": "Pequenos campos elétricos luminosos", "custo": "Limitação: Concentração prolongada"}, {"id": "umbracinese", "nome": "Umbracinese", "desc": "Formas feitas de sombra", "custo": "Limitação: Luz intensa limita o alcance"}, {"id": "criocinese", "nome": "Criocinese", "desc": "Formação de cristais de gelo", "custo": "Limitação: Mudanças rápidas cansam"}, {"id": "campos_forca", "nome": "Campos de força", "desc": "Barreiras luminosas", "custo": "Limitação: Duração limitada"}, {"id": "duplicacao", "nome": "Duplicação", "desc": "Cópias temporárias", "custo": "Limitação: Atenção dividida"}, {"id": "ilusionismo", "nome": "Ilusionismo", "desc": "Imagens sensoriais fictícias", "custo": "Limitação: Exige foco contínuo"}]);
  const ORIGENS = [{"id": "influente", "nome": "Família influente", "desc": "Em casa, o sobrenome abria portas, mas também trazia expectativas."}, {"id": "comum", "nome": "Família comum", "desc": "Em casa, o cotidiano era simples e os holofotes pareciam distantes."}, {"id": "legado", "nome": "Legado de super-heróis", "desc": "As histórias de antigos heróis faziam parte das conversas de família."}, {"id": "estrela", "nome": "Ex-estrela juvenil", "desc": "Você conhecia os bastidores das câmeras antes mesmo de entender a fama."}, {"id": "anti", "nome": "Família anti-Vought", "desc": "Em casa, as campanhas da Vought eram recebidas com perguntas, não aplausos."}, {"id": "confidencial", "nome": "Passado confidencial", "desc": "Havia lacunas nos registros da sua infância que ninguém explicava."}];
  const MOTIVOS = [{"id": "sete", "nome": "Integrar os Sete"}, {"id": "segredos", "nome": "Descobrir os segredos da Vought"}, {"id": "controle", "nome": "Aprender a controlar os poderes"}, {"id": "independencia", "nome": "Conquistar independência"}, {"id": "ajudar", "nome": "Ajudar outras pessoas"}, {"id": "valor", "nome": "Provar seu valor"}, {"id": "indefinida", "nome": "Ainda não sabe o que deseja"}];
  const labelOf = (list,id) => list.find(x=>x.id===id)?.nome || "Não registrado";
  const CARACTERISTICAS = [
    { id: 'carismatico', nome: 'Carismático', sub: 'Atrai aliados e agrada câmeras', tipo: 'normal' },
    { id: 'manipulador', nome: 'Manipulador', sub: 'Explora inseguranças em diálogos', tipo: 'normal' },
    { id: 'observador', nome: 'Observador', sub: 'Nota pistas ocultas e mentiras', tipo: 'normal' },
    { id: 'leal', nome: 'Leal', sub: 'Ganha confiança profunda de amigos', tipo: 'normal' },
    { id: 'sarcastico', nome: 'Sarcástico', sub: 'Respostas afiadas sob pressão', tipo: 'normal' },
    { id: 'paranoico', nome: 'Paranoico', sub: 'Difícil de emboscar, mas desconfiado', tipo: 'normal' },
    { id: 'estudioso', nome: 'Estudioso', sub: 'Conhece a biologia do Composto V', tipo: 'normal' },
    { id: 'influencer', nome: 'Influencer', sub: 'Já entra com base de seguidores', tipo: 'normal' },
    { id: 'empatico', nome: 'Empático', sub: 'Lê emoções e acalma aliados', tipo: 'normal' },
    { id: 'frio_pressao', nome: 'Frio sob Pressão', sub: 'Não entra em pânico no caos', tipo: 'normal' },
    { id: 'atletico', nome: 'Atlético', sub: 'Ótimo em fugas, saltos e esquivas', tipo: 'normal' },
    { id: 'briguento', nome: 'Briguento', sub: 'Luta suja mesmo sem poderes', tipo: 'normal' },
    { id: 'tolerancia_dor', nome: 'Tolerância à Dor', sub: 'Aguenta ferimentos graves de pé', tipo: 'normal' },
    { id: 'furtivo', nome: 'Furtivo', sub: 'Age em silêncio à noite', tipo: 'normal' },
    { id: 'metabolismo', nome: 'Metabolismo Rápido', sub: 'Recupera 1 ponto extra de vitalidade nas pausas', tipo: 'normal' },
    { id: 'intimidador', nome: 'Intimidador', sub: 'Impõe respeito pela postura', tipo: 'normal' },
    { id: 'maos_firmes', nome: 'Mãos Firmes', sub: 'Precisão cirúrgica com poderes', tipo: 'normal' },
    { id: 'resistente', nome: 'Resistente', sub: 'Suporta sedativos e toxinas', tipo: 'normal' },
    { id: 'agil', nome: 'Ágil', sub: 'Reage primeiro em emboscadas', tipo: 'normal' },
    { id: 'voz_comando', nome: 'Voz de Comando', sub: 'Coordena equipes em crise', tipo: 'normal' },
    { id: 'pavio_curto', nome: 'Pavio Curto', sub: 'Risco de surto ao ser provocado', tipo: 'flaw' },
    { id: 'segredo_sombrio', nome: 'Segredo Sombrio', sub: 'Esconde um incidente do passado', tipo: 'flaw' },
    { id: 'insonia', nome: 'Insônia', sub: 'Alerta à noite, exausto de dia', tipo: 'flaw' },
    { id: 'adrenalina', nome: 'Viciado em Risco', sub: 'Foca no perigo, entedia-se fácil', tipo: 'flaw' },
    { id: 'alvo_midia', nome: 'Alvo da Mídia', sub: 'Imprensa vigia cada passo seu', tipo: 'flaw' },
    { id: 'culpa', nome: 'Hesitação Moral', sub: 'Evita usar força letal', tipo: 'flaw' },
    { id: 'aprovacao', nome: 'Busca Aprovação', sub: 'Vulnerável a figuras de autoridade', tipo: 'flaw' },
    { id: 'instavel', nome: 'Poder Instável', sub: 'Oscila com raiva ou medo intenso', tipo: 'flaw' },
    { id: 'rebelde', nome: 'Insubordinado', sub: 'Dificuldade em aceitar ordens', tipo: 'flaw' },
    { id: 'lealdade_dividida', nome: 'Lealdade Dividida', sub: 'Contatos externos cobram favores', tipo: 'flaw' }
  ];

  CARACTERISTICAS.push(...[{"id": "orgulho", "nome": "Orgulho", "sub": "Dificuldade em admitir erros", "tipo": "flaw"}, {"id": "desconfiado", "nome": "Desconfiança", "sub": "Demora a aceitar ajuda", "tipo": "flaw"}, {"id": "competitivo", "nome": "Competitividade excessiva", "sub": "Pressão por resultados", "tipo": "flaw"}, {"id": "teimoso", "nome": "Teimosia", "sub": "Dificuldade em mudar de ideia", "tipo": "flaw"}, {"id": "medo_fracasso", "nome": "Medo do fracasso", "sub": "Hesita diante de expectativas", "tipo": "flaw"}]);
  const traitCount = (kind) => draft.caracteristicas.filter(id=>CARACTERISTICAS.find(t=>t.id===id)?.tipo===kind).length;
  const ATRIBUTOS_INFO = [
    { id: 'potencia', nome: 'Potência', desc: 'Força física bruta e impacto destrutivo do poder.' },
    { id: 'controle', nome: 'Controle', desc: 'Precisão técnica, furtividade e estabilidade emocional.' },
    { id: 'intelecto', nome: 'Intelecto', desc: 'Investigação, estratégia, tecnologia e leitura de pistas.' },
    { id: 'carisma', nome: 'Carisma', desc: 'Persuasão natural, mídia, liderança e imagem pública.' },
    { id: 'vigor', nome: 'Vigor', desc: 'Resistência física e fôlego para pagar o custo dos poderes.' }
  ];

  const BASE_BONDS = {
    matteo: 25,
    maya: 28,
    clara: 32,
    otavio: 30,
    zoe: 25,
    luka: 30
  };

  const BASE_ROMANCE = {
    maya: 0,
    clara: 0,
    otavio: 0,
    luka: 0
  };

  // Banco completo de 100 alunos do Ranking Oficial de Godolkin (Top 1 ao #100)
  const CAMPUS_ROSTER_BASE = [
    { basePos: 1, name: 'Dante Mercer', year: '3º Ano', power: 'Fotocinese Solar', tag: 'ELITE VOUGHT', castId: null },
    { basePos: 2, name: 'Matteo Valença', year: '3º Ano', power: 'Pirocinese', tag: 'ELITE VOUGHT', castId: 'matteo' },
    { basePos: 3, name: 'Valerie Cross', year: '3º Ano', power: 'Criocinese & Blindagem', tag: 'ELITE VOUGHT', castId: null },
    { basePos: 4, name: 'Zoe Lee', year: '2º Ano', power: 'Eletrocinese', tag: 'ELITE VOUGHT', castId: 'zoe' },
    { basePos: 5, name: 'Maya Dunlap', year: '2º Ano', power: 'Persuasão Tátil', tag: 'ELITE VOUGHT', castId: 'maya' },
    { basePos: 6, name: '[REGISTRO BLOQUEADO · F-01]', year: '2º Ano', power: 'Transferência Sigilosa', tag: 'SUSPENSO', castId: null, missing: true },
    { basePos: 7, name: 'kieran Thorne', year: '3º Ano', power: 'Grito Sônico', tag: 'ELITE VOUGHT', castId: null },
    { basePos: 8, name: "Otávio O'Connor", year: '2º Ano', power: 'Empatia & Absorção Cinética', tag: 'ELITE VOUGHT', castId: 'otavio' },
    { basePos: 9, name: 'Sienna Park', year: '2º Ano', power: 'Invisibilidade Óptica', tag: 'ELITE VOUGHT', castId: null },
    { basePos: 10, name: 'Marcus Sterling', year: '3º Ano', power: 'Voo & Densidade Óssea', tag: 'ELITE VOUGHT', castId: null },
    { basePos: 11, name: 'Elena Rostova', year: '2º Ano', power: 'Magnetismo', tag: 'DESTAQUE', castId: null },
    { basePos: 12, name: 'Devon Brooks', year: '3º Ano', power: 'Elasticidade', tag: 'DESTAQUE', castId: null },
    { basePos: 13, name: 'Camila Navarro', year: '2º Ano', power: 'Projeção Astral', tag: 'DESTAQUE', castId: null },
    { basePos: 14, name: 'Luka Lancelloti', year: '1º Ano (Calouro)', power: 'Supervelocidade', tag: 'DESTAQUE', castId: 'luka' },
    { basePos: 15, name: 'Hector Alvarez', year: '2º Ano', power: 'Pele Metálica', tag: 'DESTAQUE', castId: null },
    { basePos: 16, name: 'Chloe Bennett', year: '3º Ano', power: 'Manipulação de Gravidade', tag: 'DESTAQUE', castId: null },
    { basePos: 17, name: 'Tariq Hassan', year: '2º Ano', power: 'Teletransporte Curto', tag: 'DESTAQUE', castId: null },
    { basePos: 18, name: 'Bianca Moretti', year: '2º Ano', power: 'Feromônios', tag: 'DESTAQUE', castId: null },
    { basePos: 19, name: 'Clara Vance', year: '1º Ano (Caloura)', power: 'Manipulação de Tamanho', tag: 'DESTAQUE', castId: 'clara' },
    { basePos: 20, name: 'Julian Pierce', year: '3º Ano', power: 'Visão Térmica', tag: 'DESTAQUE', castId: null },
    { basePos: 21, name: 'Naomi Takahashi', year: '2º Ano', power: 'Reflexos Preditivos', tag: 'DESTAQUE', castId: null },
    { basePos: 22, name: 'Rafael Costa', year: '2º Ano', power: 'Hidrocinese', tag: 'DESTAQUE', castId: 'rafael' },
    { basePos: 23, name: 'Tessa Gallagher', year: '3º Ano', power: 'Regeneração Acelerada', tag: 'DESTAQUE', castId: null },
    { basePos: 24, name: 'Andre Whitaker', year: '2º Ano', power: 'Ondas Sísmicas', tag: 'DESTAQUE', castId: null },
    { basePos: 25, name: 'Sofia Lindqvist', year: '1º Ano (Caloura)', power: 'Campos de Força', tag: 'DESTAQUE', castId: null },
    { basePos: 26, name: 'Malik Henderson', year: '2º Ano', power: 'Mimetismo de Rocha', tag: 'DESTAQUE', castId: null },
    { basePos: 27, name: 'Isadora Lima', year: '2º Ano', power: 'Ilusão Sensorial', tag: 'DESTAQUE', castId: null },
    { basePos: 28, name: 'Connor Walsh', year: '3º Ano', power: 'Força Bruta', tag: 'DESTAQUE', castId: null },
    { basePos: 29, name: 'Mei-Ling Zhou', year: '2º Ano', power: 'Manipulação de Sombras', tag: 'DESTAQUE', castId: null },
    { basePos: 30, name: 'Gavin O’Malley', year: '2º Ano', power: 'Secreção Ácida', tag: 'DESTAQUE', castId: null },
    { basePos: 31, name: 'Larissa Mendes', year: '1º Ano (Caloura)', power: 'Geocinese', tag: 'INTERMEDIÁRIO', castId: 'larissa' },
    { basePos: 32, name: 'Caleb Dawson', year: '2º Ano', power: 'Salto Propulsivo', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 33, name: 'Amara Okafor', year: '2º Ano', power: 'Cura Celular', tag: 'INTERMEDIÁRIO', castId: 'amara' },
    { basePos: 34, name: 'enzo Pellegrini', year: '1º Ano (Calouro)', power: 'Aerocinese', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 35, name: 'Hannah Kowalski', year: '2º Ano', power: 'Visão de Raio-X', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 36, name: 'Diego Santoro', year: '3º Ano', power: 'Combustão de Toque', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 37, name: 'Nadia Petrova', year: '2º Ano', power: 'Elasticidade Térmica', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 38, name: 'Lucas Ferreira', year: '1º Ano (Calouro)', power: 'Sentidos Aguçados', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 39, name: 'Jade Montgomery', year: '2º Ano', power: 'Camuflagem Camaleônica', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 40, name: 'Owen Gallagher', year: '2º Ano', power: 'Endurecimento Epidérmico', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 41, name: 'Beatriz Rocha', year: '1º Ano (Caloura)', power: 'Pulsos Estáticos', tag: 'INTERMEDIÁRIO', castId: 'beatriz' },
    { basePos: 42, name: 'Trevor Hayes', year: '2º Ano', power: 'Garras Ósseas', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 43, name: 'Yumi Sato', year: '2º Ano', power: 'Equilíbrio Absoluto', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 44, name: 'Mateus Oliveira', year: '1º Ano (Calouro)', power: 'Detecção de Calor', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 45, name: 'Kira Volkov', year: '2º Ano', power: 'Duplicação Breve', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 46, name: 'Noah Sinclair', year: '1º Ano (Calouro)', power: 'Pele de Quartzo', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 47, name: 'Alice Carvalho', year: '1º Ano (Caloura)', power: 'Manipulação de Fumaça', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 48, name: 'Brandon Cole', year: '1º Ano (Calouro)', power: 'Salto Cinético', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 49, name: 'Samira Haddad', year: '2º Ano', power: 'Ressonância Vocal', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 50, name: 'Thiago Ribeiro', year: '1º Ano (Calouro)', power: 'Força Muscular Leve', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 51, name: 'Mila Novak', year: '2º Ano', power: 'Memória Fotográfica', tag: 'INTERMEDIÁRIO', castId: 'mila' },
    { basePos: 52, name: 'Davi Nogueira', year: '1º Ano (Calouro)', power: 'Toque Congelante', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 53, name: 'Paige Turner', year: '2º Ano', power: 'Visão Noturna', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 54, name: 'Samuel Boateng', year: '1º Ano (Calouro)', power: 'Resistência Térmica', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 55, name: 'Clara Monteiro', year: '2º Ano', power: 'Controle de Planta', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 56, name: 'Liam Gallagher', year: '1º Ano (Calouro)', power: 'Impulso Elástico', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 57, name: 'Renata Barros', year: '2º Ano', power: 'Aderência em Paredes', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 58, name: 'Victor Krum', year: '2º Ano', power: 'Sopro de Vendaval', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 59, name: 'Helena Duarte', year: '1º Ano (Caloura)', power: 'Luminescência', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 60, name: 'Joon-Ho Kim', year: '2º Ano', power: 'Reflexo Acústico', tag: 'INTERMEDIÁRIO', castId: null },
    { basePos: 61, name: 'pedro Alencar', year: '1º Ano (Calouro)', power: 'Mimetismo de Madeira', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 62, name: 'Zara Mensah', year: '1º Ano (Caloura)', power: 'Faíscas Estáticas', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 63, name: 'Dylan Harper', year: '2º Ano', power: 'Fôlego Anfíbio', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 64, name: 'Laura Siqueira', year: '1º Ano (Caloura)', power: 'Telepatia de Curto Alcance', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 65, name: 'Omar Farooq', year: '1º Ano (Calouro)', power: 'Velocidade de Corrida', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 66, name: 'tessa Vance-Kerr', year: '2º Ano', power: 'Visão Telescópica', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 67, name: 'Bruno Teixeira', year: '1º Ano (Calouro)', power: 'Dentes Retráteis', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 68, name: 'Chloe Moreau', year: '1º Ano (Caloura)', power: 'Neblina Local', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 69, name: 'kaio Santana', year: '1º Ano (Calouro)', power: 'Pele Borrachosa', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 70, name: 'Freya Lindholm', year: '2º Ano', power: 'Toque Febril', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 71, name: 'Arthur Melo', year: '1º Ano (Calouro)', power: 'Saliva Adesiva', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 72, name: 'Nina Dobrev-Lee', year: '1º Ano (Caloura)', power: 'Eco Localização', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 73, name: 'Hugo Vasconcelos', year: '2º Ano', power: 'Peso Aumentado', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 74, name: 'Maya Lin', year: '1º Ano (Caloura)', power: 'Coloração Capilar', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 75, name: 'Igor Sokolov', year: '1º Ano (Calouro)', power: 'Tolerância ao Frio', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 76, name: 'Camille Laurent', year: '1º Ano (Caloura)', power: 'Sussurro Direcional', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 77, name: 'Felipe Cardoso', year: '1º Ano (Calouro)', power: 'Unhas de Queratina', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 78, name: 'Sara Benitez', year: '2º Ano', power: 'Cheiro Aprimorado', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 79, name: 'leo Lombardi', year: '1º Ano (Calouro)', power: 'Micro-vibracão', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 80, name: 'Aisha Rahman', year: '1º Ano (Caloura)', power: 'Bússola Interna', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 81, name: 'Guilherme Pinto', year: '1º Ano (Calouro)', power: 'Flexibilidade Articular', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 82, name: 'Eva Lindstrom', year: '1º Ano (Caloura)', power: 'Piscar Estroboscópico', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 83, name: 'Henrique Farias', year: '1º Ano (Calouro)', power: 'Audição Seletiva', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 84, name: 'Talia Cohen', year: '2º Ano', power: 'Mudança de Voz', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 85, name: 'Victor Hugo Moraes', year: '1º Ano (Calouro)', power: 'Digestão Metálica', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 86, name: 'Clara Oswald', year: '1º Ano (Caloura)', power: 'Levitação de 10cm', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 87, name: 'Rodrigo Neves', year: '1º Ano (Calouro)', power: 'Brilho Ocular', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 88, name: 'Soraia Pires', year: '1º Ano (Caloura)', power: 'Suor Ácido Leve', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 89, name: 'benjamin Ross', year: '1º Ano (Calouro)', power: 'Prender Respiração 15m', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 90, name: 'Livia Castro', year: '1º Ano (Caloura)', power: 'Estática Capilar', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 91, name: 'Matias Silva', year: '1º Ano (Calouro)', power: 'Tato Amplificado', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 92, name: 'Giselle Paiva', year: '1º Ano (Caloura)', power: 'Imitação Gestual', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 93, name: 'Nicolas Prado', year: '1º Ano (Calouro)', power: 'Pulso Acelerado', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 94, name: 'Yara Fonseca', year: '1º Ano (Caloura)', power: 'Visão Periférica', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 95, name: 'cauã Rezende', year: '1º Ano (Calouro)', power: 'Pele Pigmentada', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 96, name: 'Estela Ramos', year: '1º Ano (Caloura)', power: 'Assovio Ultrassônico', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 97, name: 'danilo Borges', year: '1º Ano (Calouro)', power: 'Equilíbrio em Corda', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 98, name: 'Brenda Soares', year: '1º Ano (Caloura)', power: 'Calor nas Palmas', tag: 'ZONA DE CORTE', castId: null },
    { basePos: 99, name: 'Otávio Augusto', year: '1º Ano (Calouro)', power: 'Mimetismo de Cor', tag: 'ZONA DE CORTE', castId: null }
  ].map(item => ({
    ...item,
    name: item.name.startsWith('[') ? item.name : item.name.charAt(0).toUpperCase() + item.name.slice(1)
  }));

  const CHAIN_REACTIONS = [
    {
      id: 'origem_cicatriz',
      title: 'Marcas da Infância & Adolescência',
      teaser: 'As marcas do seu passado não desapareceram com a matrícula. Cada decisão atual ainda conversa com a forma como você aprendeu a sobreviver ao próprio poder.',
      steps: [
        { when: f => f.infancia_escondeu || f.infancia_impos || f.infancia_descontrole || f.infancia_maestria, description: 'O despertar do seu poder na infância definiu a primeira forma como você aprendeu a sentir medo, controle ou orgulho de si mesmo.' },
        { when: f => f.adolescencia_cautela || f.adolescencia_treino || f.adolescencia_investigou || f.adolescencia_investiga, description: 'Na adolescência, você transformou essa cicatriz em cautela, disciplina ou investigação silenciosa.' },
        { when: f => f.motivacao_ambicao || f.motivacao_verdade || f.motivacao_controle || f.motivacao_negociador, description: 'A forma como você se apresentou diante da Reitoria selou o tom da sua entrada em Godolkin.' }
      ]
    },
    {
      id: 'olhar_reitoria',
      title: 'No Radar da Reitoria',
      teaser: 'Algumas escolhas não mudam só o que os amigos pensam de você. Elas definem como a própria instituição passa a observar seus passos.',
      steps: [
        { when: f => f.t2_dir_ambicioso || f.t2_dir_controle || f.t2_dir_questionou || f.t2_dir_diplomatico, description: 'No gabinete de Caldwell, você mostrou se quer jogar o jogo institucional, negociar espaço ou desafiá-lo.' },
        { when: f => f.t4_contou_tudo || f.t4_resumiu || f.t4_brincou, description: 'Ao dividir — ou filtrar — o que ouviu sobre as “transferências”, você moldou a confiança que Maya e Otávio depositam em você.' }
      ]
    },
    {
      id: 'noite_torre_norte',
      title: 'Noite na Torre Norte',
      teaser: 'A Torre Norte foi mais do que uma festa. Ali, imagem pública, ambição e segredos começaram a andar lado a lado.',
      steps: [
        { when: f => f.f2_matteo_honesto || f.f2_matteo_misterio || f.f2_matteo_desafiou, description: 'Longe das câmeras, Matteo deixou claro que o topo do ranking cobra um preço que o público não vê.' },
        { when: f => f.f5_usou_poder || f.f5_discreto, description: 'No tumulto da pista, você decidiu se destacar ou se preservar — e alguém certamente reparou nisso.' },
        { when: f => f.pacto_investigacao || f.pacto_duplo || f.pacto_silencio, description: 'O pacto fechado na varanda desenhou o tipo de grupo que vocês tentariam formar a partir dali.' }
      ]
    },
    {
      id: 'primeiros_coracoes',
      title: 'Fagulhas no Campus',
      teaser: 'Nem toda aproximação vira romance, mas alguns gestos ficam no ar por mais tempo do que deveriam.',
      steps: [
        { when: f => f.t5_flerte_maya || f.t5_flerte_clara || f.t5_flerte_otavio || f.t5_flerte_luka, description: 'Entre uma conversa e outra no refeitório, você deixou escapar um primeiro sinal de interesse.' },
        { when: f => f.f6_flerte_maya || f.f6_flerte_clara || f.f6_flerte_otavio || f.f6_flerte_luka, description: 'Na festa da Torre Norte, esse interesse ganhou um pouco mais de coragem antes da reunião na varanda.' }
      ]
    }
  ];

  let slot = 1;
  let save = null;
  let screen = 'menu';
  let drawerOpen = false;
  let castSelected = CAST[0]?.id || 'matteo';
  let chainSelected = null;
  let rankingFilter = 'all'; // 'all' | 'top10' | 'near' | 'freshmen'
  let chainFlash = null;
  let chainTimer = null;
  let rankFlash = null;
  let rankTimer = null;
  let memoryFlash = [], memoryTimer, mapSelected = null;

  let creatorStep = 1;
  let draft = null;

  const safe = (s) => String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

  function getFirstName(fullName) {
    const clean = String(fullName || '').trim();
    if (!clean) return 'Calouro';
    return clean.split(/\s+/)[0];
  }

  function resetDraft() {
    draft = {
      nome: '',
      idade: 18,
      pronomes: 'ele/dele',
      arquetipo: 'prodigio',
      origem: 'comum', motivacao: 'indefinida',
      poder_id: 'hemocinese',
      caracteristicas: [],
      atributos: { potencia: 1, controle: 1, intelecto: 1, carisma: 1, vigor: 1 }
    };
    creatorStep = 1;
  }

  function getRankTier(pos) {
    if (pos <= 10) return 'ELITE VOUGHT';
    if (pos <= 30) return 'DESTAQUE';
    if (pos <= 60) return 'INTERMEDIÁRIO';
    return 'ZONA DE CORTE';
  }

  // Monta a tabela dinâmica de 100 posições (#1 a #100) inserindo o jogador na sua posição exata
  function buildFullRankingList() {
    if(save?.season190?.ranking) return save.season190.ranking;
    const playerRank = save ? Math.max(1, Math.min(100, save.perfil.ranking_campus)) : 48;
    const playerDelta = save ? (save.lastRankDelta || 0) : 0;
    const playerPowerObj = save ? PODERES.find(p => p.id === save.perfil.poder_id) : null;
    const playerPowerShort = playerPowerObj ? playerPowerObj.nome.split(' (')[0] : 'Mutação Composto V';

    const list = [];
    let npcIdx = 0;
    for (let pos = 1; pos <= 100; pos++) {
      if (pos === playerRank) {
        list.push({
          pos,
          name: save ? save.perfil.nome : 'Seu Aluno (Calouro)',
          year: '1º Ano (Calouro)',
          power: playerPowerShort,
          tag: getRankTier(pos),
          isPlayer: true,
          delta: playerDelta
        });
      } else {
        const npc = CAMPUS_ROSTER_BASE[npcIdx++] || {
          name: `Estudante #${pos}`,
          year: '1º Ano (Calouro)',
          power: 'Habilidade Latente',
          tag: getRankTier(pos),
          castId: null
        };
        list.push({
          pos,
          name: npc.name,
          year: npc.year,
          power: npc.power,
          tag: npc.tag,
          castId: npc.castId || null,
          missing: !!npc.missing,
          isPlayer: false,
          delta: 0
        });
      }
    }
    return list;
  }

  // Capítulo I: estado separado para migração não destrutiva.
  const isC2=()=>!!save?.node?.startsWith('c2_');
  const isC1=()=>!!save?.node?.startsWith('c1_');
  const inSeason=()=>isC1()||isC2()||isC3()||isC4()||isC5()||isC6();
  // Season III: persistent state, catalogue, recap and achievement collection.
  const isC3=()=>!!save?.node?.startsWith('c3_');
  const C3_LIMIT={invest:2,free1:2,free2:2,festival:3};
  const C3_COPY=x=>JSON.parse(JSON.stringify(x));
  function state100(){const st=init190();return st.c3||={counts:{invest:0,free1:0,free2:0,festival:0},activities:[],activeMs:0,start:{rank:save.perfil.ranking_campus,bonds:{...save.bonds},stats:{...st.stats}},affective:{},applied:[],attributePoint:0};}
  function start100(){if(save?.node!=='c2_end')return;snapshot206(true);state100().start.romance=C3_COPY(save.romance||{});const prior=init190().stats,position=save.perfil.ranking_campus;save.flags.c3_news_focus=position<=12||prior.publica>=65?'player':prior.vought>=55?'matteo':'dante';save.node='c3_start';if(!save.visited.includes(save.node))save.visited.push(save.node);save.lastUtterance=null;normalizeResources(save);save.recursos.vitalidade=Math.min(100,save.recursos.vitalidade+12);save.recursos.estresse=Math.max(0,save.recursos.estresse-12);snapshotAct();store();game();}
  function chain100(id,title,text,done=false){if(!text)return;chain190(id,title,'III',text);if(done)init190().chains[id].status='closed';}
  function apply100(c,to,repeated,changes){const st=init190(),q=state100(),f=save.flags;if(repeated)return;
    if(c?.c3_pick){q.counts[c.c3_pick]=(q.counts[c.c3_pick]||0)+1;if(c.c3_pick.startsWith('free')||c.c3_pick==='festival'){q.returnHub='c3_'+c.c3_pick;q.activities.push({id:to,title:SCENES[to].title,period:c.c3_pick});}}
    for(const [k,d] of Object.entries(c?.stats190||{})){if(!(k in st.stats))continue;const from=st.stats[k];st.stats[k]=k==='xp'?Math.max(0,from+d):clampSocial(from+d);if(st.stats[k]!==from)changes.push({name:S190_NAMES[k],from,to:st.stats[k],type:'attribute'});}
    if(c?.c3_interest||c?.c3_casual){const id=c.c3_interest||c.c3_casual;if(romanceAvailable(id)&&SCENES[save.node]?.people?.includes(id)){const a=socialFor(id),from=romanceScore101(id);save.romance[id]=clampSocial(from+1);if(c.c3_interest){const open=a.trust>=32&&a.respect>=30&&(save.bonds[id]||28)>=32;const response=open?'aberto':'neutro';f['c3_recip_'+id]=response;q.affective[id]={...q.affective[id],response,interest:true,invitation:open};st.relationships[id]={...st.relationships[id],interest:true,response};}else{q.affective[id]={...q.affective[id],interest:true};st.relationships[id]={...st.relationships[id],interest:true};}if(save.romance[id]!==from)changes.push({name:CAST.find(x=>x.id===id)?.name||id,from,to:save.romance[id],type:'romance'});}}
    // Optional invitation confirmation: one point, once, only while the NPC remains open.
    if(c?.c3_confirmInterest){const id=c.c3_confirmInterest,a=q.affective[id],key='c3_confirmed_interest_'+id;if(romanceAvailable(id)&&SCENES[save.node]?.people?.includes(id)&&a?.response==='aberto'&&a.invitation!==false&&!f[key]){const from=romanceScore101(id);save.romance[id]=clampSocial(from+1);f[key]=true;if(save.romance[id]!==from)changes.push({name:CAST.find(x=>x.id===id)?.name||id,from,to:save.romance[id],type:'romance'});}}
    // A new explicit group preference or decline does not create a romantic commitment.
    if(c?.c3_groupPreference){const id=c.c3_groupPreference;if(q.affective[id]){q.affective[id].invitation=false;}}

    if(c?.c3_evolve){if(st.level<2&&st.stats.xp>=100&&st.stats.dominio>=20){st.level=2;st.pe=(st.pe||0)+1;f.c3_levelup=true;changes.push({name:'Nível II — Controle',from:1,to:2,type:'level'});chain100('mutation','A primeira manifestação','Você conquistou o Nível II após um novo exercício supervisionado de Hart.');}}
    if(save.node==='c3_news')chain100('victory','O peso da vitória',({coletivo:'Você defendeu o reconhecimento de todos que participaram do resgate.',imagem:'Você reconheceu o valor da atenção pública, mas criticou a cobertura incompleta.',questionou:'Você questionou a cobertura do resgate.',equilibrio:'Você propôs reconhecer os acertos sem ocultar a falha.'})[f.c3_news]);
    if(save.node==='c3_program')chain100('talent','Uma oportunidade de ouro',({aceitou:'Você aceitou conversar sobre o programa especializado, sem assumir compromisso.',informacoes:'Você pediu informações sobre os objetivos do programa especializado.',recusou:'Você optou por permanecer nas aulas regulares.'})[f.c3_program]);
    if(save.node==='c3_compare')chain100('luka_talent','À sombra do próprio talento',({calma:'Você mostrou a Luka a diferença entre a data de publicação e a data da mostra.',grupo:'Você convidou Maya a esclarecer a data equivocada.',conferiu:'Você propôs conferir os registros em conjunto.'})[f.c3_luka_error]);
    if(save.node==='c3_matteo_past')chain100('clara_matteo','O que deixamos para trás','Você ouviu as duas versões da apresentação que Clara e Matteo haviam combinado antes de Godolkin.');
    if(save.node==='c3_zoe_post')chain100('zoe_frame','Fora do enquadramento',({apoio:'Você defendeu o direito de Zoe de decidir sobre a publicação de suas fotografias.',equilibrio:'Você distinguiu a visibilidade da campanha da autorização de Zoe.',autonomia:'Você perguntou a Zoe como ela desejava resolver a publicação.'})[f.c3_zoe_response]);
    if(save.node==='c3_photo')chain100('festival_memory','Uma noite para lembrar',({espontanea:'Você sugeriu uma fotografia espontânea com o grupo ao final do festival.',parcial:'Você respeitou quem preferiu ficar fora da fotografia do festival.',sem_foto:'Você preferiu guardar a lembrança do festival sem tirar uma fotografia.'})[f.c3_photo]);
    if(save.node==='c3_maya_hall')chain100('maya_limits','O limite de uma escolha',({ouviu:'Você ofereceu a Maya espaço para falar das preocupações com sua mutação.',perguntou:'Você perguntou se Maya se sentia livre para discordar durante as consultas.',espaco:'Você respeitou a decisão de Maya de refletir sozinha.'})[f.c3_maya]);
    if(save.node==='c3_attention')chain100('investigation','Perguntas sem resposta',({perguntou:'Você questionou Audrey sobre a transferência de Nicolas após pesquisar a antiga ala.',ouviu:'Você ouviu a orientação de Audrey após as consultas à antiga ala.',analise:'Você explicou a Audrey que o grupo estava distinguindo os fatos das hipóteses.'})[f.c3_attention]);
    if(save.node==='c3_before_film')chain100('otavio_present','Quem esteve presente',({otavio:'Você reconheceu a frustração de Otávio quando Luka diminuiu a importância do curta.',ambos:'Você ouviu os dois colegas durante a discussão sobre o curta e a investigação.',espaco:'Você deixou Luka e Otávio resolverem a discussão no próprio tempo.',empatia:'Você reconheceu a necessidade de Otávio receber apoio dos amigos.'})[f.c3_arg]);
    if(save.node==='c3_film_choice'&&f.c1_promise){chain100('promise','Uma promessa antiga',f.c3_film_attended?'Você compareceu à apresentação de O que fica, cumprindo o compromisso com Otávio.':'Você escolheu a sessão de estudos e não compareceu à apresentação que havia prometido assistir.',true);if(!f.c3_film_attended){const from=save.bonds.otavio??30;save.bonds.otavio=clampSocial(from-2);changes.push({name:"Otávio O'Connor",from,to:save.bonds.otavio,type:'bond'});}}
    if(c?.c3_finish){finish100();}
  }
  function finish100(){const st=init190(),q=state100();if(q.complete)return;const calc=a=>.25*a.dominio+.20*a.popularidade+.20*a.publica+.15*a.comercial+.10*a.academico+.10*a.midia;const diff=calc(st.stats)-calc(q.start.stats);const prior=st.ranking;const missing=prior.find(x=>x.missing);const sorted=prior.filter(x=>!x.missing).map(x=>({...x,oldPos:x.pos,score:100-x.pos+(x.isPlayer?diff*1.5:((x.pos*17)%5-2)*.3)})).sort((a,b)=>b.score-a.score||a.oldPos-b.oldPos);st.ranking=[];for(let pos=1;pos<=100;pos++){if(pos===6&&missing){st.ranking.push({...missing,pos,delta:0});continue;}const row=sorted.shift();if(row)st.ranking.push({...row,pos,delta:row.oldPos-pos,tag:getRankTier(pos)});}const row=st.ranking.find(x=>x.isPlayer);if(row){save.perfil.ranking_campus=row.pos;save.lastRankDelta=row.delta;}q.attributePoint=1;q.complete=true;}
  function snapshot100(){const q=save?.season190?.c3;if(!q?.complete||q.final)return;const st=save.season190;q.final=C3_COPY({rank:save.perfil.ranking_campus,stats:st.stats,level:st.level,bonds:save.bonds,romance:save.romance,flags:save.flags,activities:q.activities,activeMs:q.activeMs,decisions:(save.history||[]).filter(h=>h.from?.startsWith('c3_')&&h.importantDecision),attributes:save.atributos,affective:q.affective});}
  function progress100(){const marks=[['c3_start',2],['c3_news',12],['c3_program',20],['c3_invest',27],['c3_free1',36],['c3_free2',45],['c3_bridge4',54],['c3_festival_intro',64],['c3_photo',73],['c3_week4',76],['c3_ala_debate',81],['c3_attention',87],['c3_before_film',90],['c3_film_choice',93],['c3_evening',96],['c3_last',99],['c3_end',100]];return marks.reduce((n,[id,v])=>save.visited.includes(id)?v:n,0);}
  const TROPHIES100=[
    ['prologue',0,'O início de tudo','Conclua o prólogo.',s=>s.visited?.includes('end')||s.node==='end'],['c1',1,'Calouro de respeito','Conclua o Capítulo I.',s=>s.visited?.includes('c1_end')],['c2',2,'O preço de subir','Conclua o Capítulo II.',s=>s.visited?.includes('c2_end')],['bea',2,'Heróis de verdade','Defenda Beatriz após o incidente.',s=>s.flags?.c2_incident==='apoio'],['team',2,'Espírito de equipe','Vença o Desafio de Ascensão.',s=>s.season190?.c2?.placement===1],['level',2,'Além da manifestação','Alcance o Nível II da mutação.',s=>(s.season190?.level||0)>=2],['top10',1,'Entre os melhores','Alcance o Top 10 do ranking.',s=>s.perfil?.ranking_campus<=10||s.season190?.c2?.final206?.rank<=10||s.season190?.c3?.final?.rank<=10],['festival',3,'Muito além do ranking','Participe do festival universitário.',s=>s.flags?.c3_festival],['film',3,'Antes dos créditos','Compareça à apresentação do curta.',s=>s.flags?.c3_film_attended&&s.visited?.includes('c3_film_after')],['promise',3,'A palavra tem valor','Cumpra a promessa feita a Otávio.',s=>s.flags?.c1_promise&&s.flags?.c3_film_attended&&s.visited?.includes('c3_film_after')],['both',3,'Dois lados da história','Ouça as versões de Clara e Matteo.',s=>s.flags?.c3_heard_clara&&s.flags?.c3_heard_matteo],['zoe',3,'Sem filtros','Conheça o projeto fotográfico de Zoe.',s=>s.flags?.c3_story_zoe],['evidence',3,'Nada é por acaso','Encontre uma evidência da pesquisa anterior.',s=>s.flags?.c3_ala_evidence],['c3',3,'Fora dos holofotes','Conclua o Capítulo III.',s=>s.visited?.includes('c3_end')],['special',3,'Olhar atento','Identifique a diferença nas datas por uma escolha especial.',s=>s.flags?.c3_luka_error==='conferiu',true],['photo',3,'Uma noite para lembrar','Registre uma fotografia espontânea no festival.',s=>s.flags?.c3_photo==='espontanea',true]];
  TROPHIES100.push(['c4',4,'A imagem perfeita','Conclua o Capítulo IV.',s=>s.visited?.includes('c4_end')],['atrain',4,'Encontro com uma lenda','Participe da palestra do Trem-Bala.',s=>s.flags?.c4_atrain],['independent',4,'Meu próprio caminho','Recuse as propostas preliminares.',s=>s.flags?.c4_contract==='nenhum'],['sponsor',4,'Futuro promissor','Aceite uma proposta preliminar.',s=>['hero','tech','creative'].includes(s.flags?.c4_contract)],['commitment',4,'Compromisso cumprido','Realize um compromisso do capítulo anterior.',s=>s.flags?.c4_commitment],['attribute',4,'Mais do que números','Desenvolva um atributo principal até o nível máximo.',s=>s.flags?.c4_attribute_max===true],['bea_case',4,'Um lugar vazio','Conheça a resposta oficial sobre Beatriz.',s=>s.flags?.c4_bea_transfer,true],['parallel',4,'Além do ranking','Registre a evidência das avaliações paralelas.',s=>s.flags?.c4_parallel_evidence,true],['homelander',4,'Convidado surpresa','Acompanhe a participação especial na gala.',s=>s.visited?.includes('c4_home_react'),true]);
  const TROPHY_KEY100='genv_godolkin_achievements_v1';let achievementFlash100=[],trophyFilter100='all';
  function trophyCollection100(){const raw=localRead(TROPHY_KEY100,{});return raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};}
  function syncTrophies100(state,notify=false){if(!state)return;const collection=trophyCollection100();let fresh=[];for(const [id,ch,title,desc,test] of TROPHIES100){if(state.achievements100?.[id]&&!collection[id])collection[id]=true;try{if(test(state)&&!collection[id]){collection[id]=true;fresh.push(title);}}catch{}}try{localStorage.setItem(TROPHY_KEY100,JSON.stringify(collection));}catch{}if(notify&&fresh.length)achievementFlash100=fresh;return collection;}
  function achievements100(){for(let n=1;n<=3;n++)syncTrophies100(readSlot(n));syncTrophies100(save);const col=trophyCollection100();const count=TROPHIES100.filter(t=>col[t[0]]).length;const filtered=TROPHIES100.filter(t=>trophyFilter100==='all'||String(t[1])===trophyFilter100||trophyFilter100==='obtained'&&col[t[0]]||trophyFilter100==='locked'&&!col[t[0]]);const future=['all','locked'].includes(trophyFilter100)?[7,8,9,10]:Number(trophyFilter100)>=7?[Number(trophyFilter100)]:[];newPanel('achievements100','Conquistas',`<div class="season-intro"><span>COLEÇÃO DA TEMPORADA I</span><h2>🏆 ${count}/${TROPHIES100.length} disponíveis</h2><div class="meter"><i style="width:${count/TROPHIES100.length*100}%"></i></div><p>Conquistas compartilhadas entre partidas neste navegador.</p></div><div class="recap198-tabs">${[['all','Todas'],['obtained','Obtidas'],['locked','Bloqueadas']].map(([id,l])=>`<button class="${trophyFilter100===id?'primary':'secondary'}" data-trophy-filter="${id}">${l}</button>`).join('')}</div><div class="trophy100-chapters">${Array.from({length:11},(_,i)=>`<button class="${trophyFilter100===String(i)?'primary':'secondary'}" data-trophy-filter="${i}">${i===0?'P':i}</button>`).join('')}</div>${filtered.map(([id,ch,title,desc,test,secret])=>`<div class="trophy100 ${col[id]?'unlocked':''}"><span>${col[id]?'🏆':'🔒'}</span><div><small>${ch?'CAPÍTULO '+ch:'PRÓLOGO'} · ${col[id]?'OBTIDA':'BLOQUEADA'}</small><b>${safe(secret&&!col[id]?'Conquista secreta':title)}</b><p>${safe(secret&&!col[id]?'Revelada ao desbloquear.':desc)}</p></div></div>`).join('')||'<p class="fine">Nenhuma conquista nesta seleção.</p>'}${future.map(ch=>`<div class="trophy100"><span>🔒</span><div><b>Capítulo ${ch}</b><p>Conquistas ainda indisponíveis.</p></div></div>`).join('')}`);}
  function academic100(){const st=init190(),q=state100();newPanel('academic190','Portal acadêmico',`<div class="season-intro"><span>SEMANAS 3 E 4</span><h2>Agenda de Godolkin</h2><p>Desempenho ${st.stats.academico}%</p></div><div class="s190-entry"><b>Semana 3</b><small>Segunda: retorno às aulas · Terça: programa especializado · Qua/Qui: clubes e treinamento · Sexta: preparativos · Sábado: Campus After Hours</small></div><div class="s190-entry"><b>Semana 4</b><small>Segunda: aula de ética · Quarta: exposição histórica · Sexta: mostra de cinema</small></div><div class="s190-entry"><b>Curta de Otávio</b><small>${save.visited.includes('c3_film_after')?'Compareceu':save.visited.includes('c3_film_absent')?'Não compareceu':save.flags.c1_promise?'Compromisso pendente · Sexta-feira, 17h':'Mostra aberta aos estudantes · Sexta-feira, 17h'}</small></div>`);}
  function end100(){const q=state100();snapshot100();const f=q.final;if(!f){game();return;}screen='end100';drawerOpen=false;let body='';if(recapTab198==='overview'){body=`<div class="s190-grid">${[['Ranking inicial','#'+q.start.rank],['Ranking final','#'+f.rank],['Mutação','Nível '+f.level],['XP',f.stats.xp],['Domínio',f.stats.dominio+'%'],['Acadêmico',f.stats.academico+'%'],['Tempo ativo',f.activeMs?Math.max(1,Math.round(f.activeMs/60000))+' min':'Não medido']].map(([k,v])=>`<div class="s190-stat"><small>${safe(k)}</small><b>${safe(v)}</b></div>`).join('')}</div><h2>Ponto de atributo</h2>${q.attributePoint&&save.node==='c3_end'?`<p class="fine">Distribua um ponto, até o limite de quatro por atributo.</p>${ATRIBUTOS_INFO.map(a=>`<button class="secondary" data-attribute100="${a.id}" ${save.atributos[a.id]>=4?'disabled':''}>${safe(a.nome)} · ${save.atributos[a.id]}/4 +</button>`).join('')}`:'<p>Distribuição registrada.</p>'}<h2>Acontecimentos</h2><p>${f.flags.c3_film_attended?'Você compareceu à mostra.':'Você não compareceu à mostra.'} ${f.flags.c3_ala_evidence?'O grupo encontrou uma referência da antiga ala.':''}</p>`;}else if(recapTab198==='bonds'){body=ALL_CAST.filter(c=>f.bonds[c.id]!==undefined).map(c=>{const d=f.bonds[c.id]-(q.start.bonds[c.id]??28);return `<div class="s190-entry"><b>${safe(c.name)}</b><small>${d>=0?'+':''}${d} afinidade${C4_IDS.includes(c.id)?' · Romance final '+(f.romance?.[c.id]||0)+'/100'+((q.start.romance||save.checkpoints?.c3_start?.romance)?' · variação '+((f.romance?.[c.id]||0)-((q.start.romance||save.checkpoints.c3_start.romance)[c.id]||0)):''):''}${f.affective[c.id]?' · Interesse sinalizado':''}</small></div>`}).join('');}else if(recapTab198==='activities'){body=f.activities.map(a=>`<div class="s190-entry"><b>${safe(a.title)}</b><small>${safe(a.period==='festival'?'Festival':'Período livre')}</small></div>`).join('')||'<p>Nenhuma atividade opcional.</p>';}else body=f.decisions.map(h=>`<div class="s190-entry"><b>${safe(h.importantDecision.title)}</b><small>${safe(h.label)}</small></div>`).join('');layout(`<main class="panel-view"><div class="panel"><div class="kicker">CAPÍTULO III · CONCLUÍDO</div><h1>Fora dos holofotes</h1>${achievementFlash100.length?`<div class="trophy100 unlocked"><span>🏆</span><div><b>Conquista desbloqueada</b><p>${achievementFlash100.map(safe).join(" · ")}</p></div></div>`:""}<div class="recap198-tabs">${[['overview','Resumo'],['bonds','Vínculos'],['activities','Atividades'],['choices','Decisões']].map(([id,l])=>`<button class="${recapTab198===id?'primary':'secondary'}" data-recap198="${id}">${l}</button>`).join('')}</div>${body}<div class="chapter198-next"><small>A SEGUIR</small><h2>Capítulo IV — A imagem perfeita</h2>${save.node==='c3_end'?'<button class="primary" data-action="start110">INICIAR CAPÍTULO IV ›</button>':'<button class="secondary" data-action="resume">Retomar partida atual</button>'}</div><div class="button-row"><button class="primary" data-action="achievements100">Conquistas</button><button class="secondary" data-action="export">Exportar save</button><button class="secondary" data-action="chains190">Reação em Cadeia</button><button class="secondary" data-action="chapters198">Capítulos</button>${save.checkpoints?.c3_start?'<button class="secondary" data-replay-act="c3_start">Revisitar em slot vazio</button>':''}<button class="secondary" data-action="menu">Menu principal</button></div></div></main>`);}

  // V1.3.2 — independent fourth chapter, commitments and immutable recap.
  const isC4=()=>!!save?.node?.startsWith('c4_');
  const C4_IDS=['clara','luka','maya','otavio'];
  const C4_LIMIT={free1:2,free2:2,gala:2};
  const C4_NAMES={hero:'Hero Development',tech:'Innovation',creative:'Studios',nenhum:'Independente'};
  const C4_EVENTS={clara:'Show acústico',luka:'Sessão de suspense',maya:'Tarde de leitura',otavio:'Sessão de animação'};
  const c4Name=id=>ALL_CAST.find(x=>x.id===id)?.name||id;
  function state110(){const st=init190();return st.c4||={counts:{free1:0,free2:0,gala:0},activities:[],commitments:Object.fromEntries(C4_IDS.map(id=>[id,{prior:save.flags['c3_invite_'+id]||'nenhum',done:false}])),interest:{},relationship:{},activeMs:0,complete:false,start:C3_COPY({rank:save.perfil.ranking_campus,stats:st.stats,bonds:save.bonds,romance:save.romance||{},attributes:save.atributos})};}
  function start110(){if(save?.node!=='c3_end'||!chapterComplete198(CHAPTERS_198[3]))return;snapshot100();state110();save.node='c4_start';if(!save.visited.includes(save.node))save.visited.push(save.node);save.lastUtterance=null;normalizeResources(save);save.recursos.vitalidade=Math.min(100,save.recursos.vitalidade+12);save.recursos.estresse=Math.max(0,save.recursos.estresse-12);snapshotAct();store();game();}
  function c4CanDefine(id){const q=state110(),previous=save.season190?.c3?.affective?.[id];return romanceAvailable(id)&&q.commitments[id]?.done&&previous?.response==='aberto'&&previous?.invitation!==false&&q.commitments[id].prior==='aceitou'&&romanceScore101(id)>=12&&(save.bonds[id]||0)>=35&&socialFor(id).trust>=32&&!Object.values(q.relationship).includes('compromisso');}
  function c4RankBea(){const st=init190(),q=state110();if(q.beaRank)return;const row=st.ranking.find(x=>x.castId==='beatriz'||x.name==='Beatriz Rocha');if(!row)return;const from=row.pos;const others=st.ranking.filter(x=>x!==row&&x.pos!==6);const missing=st.ranking.find(x=>x.pos===6);let i=0;st.ranking=Array.from({length:100},(_,j)=>{let pos=j+1;const x=pos===100?row:pos===6?missing:others[i++];return {...x,pos,tag:pos===6?x.tag:getRankTier(pos),delta:x.pos-pos};});q.beaRank={from,to:100};const player=st.ranking.find(x=>x.isPlayer);if(player)save.perfil.ranking_campus=player.pos;}
  function c4RankFinish(){const st=init190(),q=state110();const calc=a=>.25*a.dominio+.20*a.popularidade+.20*a.publica+.15*a.comercial+.10*a.academico+.10*a.midia;const d=calc(st.stats)-calc(q.start.stats);const reserved=st.ranking.filter(x=>x.pos===6||x.castId==='beatriz'||x.name==='Beatriz Rocha');const others=st.ranking.filter(x=>!reserved.includes(x)).map(x=>({...x,score:100-x.pos+(x.isPlayer?d*1.5:((x.pos*19)%5-2)*.25)})).sort((a,b)=>b.score-a.score||a.pos-b.pos);let i=0;st.ranking=Array.from({length:100},(_,j)=>{const pos=j+1;const x=reserved.find(r=>r.pos===pos)||others[i++];return {...x,pos,tag:pos===6||x.transferred?x.tag:getRankTier(pos),delta:x.pos-pos};});const player=st.ranking.find(x=>x.isPlayer);if(player){save.perfil.ranking_campus=player.pos;save.lastRankDelta=q.start.rank-player.pos;}}
  function apply110(c,to,repeated,changes){const st=init190(),q=state110(),f=save.flags;if(repeated)return;
    if(c?.c4_pick){q.counts[c.c4_pick]++;q.returnHub='c4_'+c.c4_pick;q.activities.push({id:to,title:SCENES[to].title,period:c.c4_pick});}
    if(c?.c4_offer)q.offers=[...new Set([...(q.offers||[]),c.c4_offer])];
    for(const [k,d] of Object.entries(c?.stats190||{})){if(!(k in st.stats))continue;const from=st.stats[k];st.stats[k]=k==='xp'?Math.max(0,from+d):clampSocial(from+d);if(st.stats[k]!==from)changes.push({name:S190_NAMES[k],from,to:st.stats[k],type:'attribute'});}
    if(c?.c4_interest){const {id,points}=c.c4_interest;if(romanceAvailable(id)&&SCENES[save.node]?.people?.includes(id)&&q.relationship[id]!=='amizade'){const from=romanceScore101(id);save.romance[id]=clampSocial(from+points);q.interest[id]=(q.interest[id]||0)+1;if(save.romance[id]!==from)changes.push({name:c4Name(id),from,to:save.romance[id],type:'romance'});}}
    if(c?.c4_commit){const id=c.c4_commit,entry=q.commitments[id];if(entry&&!entry.done){entry.done=true;if(['aceitou','grupo'].includes(entry.prior)){f.c4_commitment=true;chain190('commitments4','Compromissos do coração','IV','Você participou de '+C4_EVENTS[id]+' conforme o combinado anterior.');}if(entry.prior==='aceitou'&&save.flags['c3_confirmed_interest_'+id]&&q.interest[id]>0){const from=romanceScore101(id);save.romance[id]=clampSocial(from+4);if(save.romance[id]!==from)changes.push({name:c4Name(id),from,to:save.romance[id],type:'romance'});}}}
    if(c?.c4_relationship&&c4CanDefine(c.c4_relationship)){q.relationship[c.c4_relationship]='compromisso';f.c4_relationship=true;chain190('commitments4','Compromissos do coração','IV','O vínculo com '+c4Name(c.c4_relationship)+' passou a constar como compromisso mútuo.');}
    if(c?.c4_friend)q.relationship[c.c4_friend]='amizade';
    if(c?.c4_offer){const id=c.c4_offer;const fit=id==='hero'?(save.perfil.ranking_campus<=30||st.stats.publica>=60||save.perfil.motivacao==='sete'):id==='tech'?(st.stats.academico>=60||(save.atributos.intelecto||1)>=3):(st.stats.midia>=50||(save.atributos.carisma||1)>=3);q.fit||={};q.fit[id]=fit;}
    if(save.node.startsWith('c4_contract_')&&['hero','tech','creative'].includes(f.c4_contract)&&!q.fitBonus&&q.fit?.[f.c4_contract]){const from=st.stats.comercial;st.stats.comercial=clampSocial(from+2);q.fitBonus=true;if(from!==st.stats.comercial)changes.push({name:'Adequação profissional',from,to:st.stats.comercial,type:'attribute'});}
    if(c?.c4_evolve&&st.level<2&&st.stats.xp>=100&&st.stats.dominio>=20){st.level=2;st.pe=(st.pe||0)+1;changes.push({name:'Nível II — Controle',from:1,to:2,type:'level'});}
    if(to==='c4_bea_rank'){c4RankBea();chain190('bea_case','A última da lista','IV','A reavaliação colocou Beatriz na última posição da Zona de Corte.');}
    if(to==='c4_bea_absent')chain190('bea_case','A última da lista','IV','Beatriz não retornou após a convocação para avaliação individual.');
    if(to==='c4_transfer'){const row=st.ranking.find(x=>x.castId==='beatriz'||x.name==='Beatriz Rocha');if(row){row.transferred=true;row.tag='TRANSFERÊNCIA INFORMADA';}f.c4_bea_transfer=true;chain190('bea_case','A última da lista','IV','A secretaria informou a transferência de Beatriz sem divulgar o destino.');}
    if(to==='c4_elias_after')chain190('investigation','Perguntas sem resposta','IV','Elias confirmou que Nicolas participou de avaliações especiais.');
    if(to==='c4_zoe_offer')chain190('zoe_frame','Fora do enquadramento','IV','Zoe pediu condições de autoria antes de aceitar a campanha.');
    if(to==='c4_maya_after')chain190('maya_limits','O limite de uma escolha','IV','Maya e Clara discutiram responsabilidades e autonomia durante a aula.');
    if(to==='c4_otavio_offer')chain190('otavio_present','Quem esteve presente','IV','Luka e Otávio reorganizaram os horários e conversaram sobre a oficina.');
    if(to==='c4_atrain_after'){f.c4_atrain=true;chain190('seven','Diante de uma lenda','IV','Você participou da palestra de Trem-Bala.');}
    if(to==='c4_home_react')chain190('seven','Diante de uma lenda','IV','Você acompanhou a participação do Capitão Pátria na gala.');
    if(save.node==='c4_promo')chain190('image','O preço da imagem','IV',({coletivo:'Você reconheceu os estudantes envolvidos na Ascensão.',bea:'Você questionou a ausência de Beatriz na cobertura.',reservado:'Você reservou a discussão sobre o vídeo para depois.',apoio:'Você destacou as oportunidades da campanha.',relatorio:'Você distinguiu a campanha de um relatório acadêmico.'})[f.c4_promo]);
    if(c?.c4_chain)chain190(c.c4_chain[0],c.c4_chain[1],'IV',c.c4_chain[2]);
    if(c?.c4_finish&&!q.complete){c4RankFinish();q.complete=true;}
  }
  function snapshot110(){const q=save?.season190?.c4;if(!q?.complete||q.final)return;const st=save.season190;q.final=C3_COPY({rank:save.perfil.ranking_campus,stats:st.stats,level:st.level,bonds:save.bonds,romance:save.romance||{},flags:save.flags,attributes:save.atributos,activities:q.activities,commitments:q.commitments,relationship:q.relationship,activeMs:q.activeMs,decisions:(save.history||[]).filter(h=>h.from?.startsWith('c4_')&&h.importantDecision)});}
  function progress110(){return [['c4_start',2],['c4_bea_rank',10],['c4_sponsor_intro',20],['c4_free1',30],['c4_free2',38],['c4_train_intro',44],['c4_invest_intro',52],['c4_transfer',60],['c4_augusto',65],['c4_gala_prep',75],['c4_dinner',81],['c4_homelander',85],['c4_gala_free',89],['c4_gala_end',94],['c4_final_meet',96],['c4_last',99],['c4_end',100]].reduce((v,[id,n])=>save.visited.includes(id)?n:v,0);}
  function c4AgendaHtml(){const q=state110();return `<h2>Compromissos</h2>${C4_IDS.map(id=>{const a=q.commitments[id];return `<div class="s190-entry"><b>${safe(c4Name(id))} · ${safe(C4_EVENTS[id])}</b><small>${a.done?'Realizado':a.prior==='aceitou'?'Individual · pendente':a.prior==='grupo'?'Em grupo · pendente':a.prior==='recusou'?'Convite recusado · atividade aberta':'Atividade aberta'}</small></div>`;}).join('')}`;}
  function c4AttributeHtml(){const q=save?.season190?.c3;if(!q?.attributePoint)return '';return `<h2>Ponto de atributo disponível</h2><p class="fine">Recompensa do Capítulo III ainda não utilizada.</p>${ATRIBUTOS_INFO.map(a=>`<button class="secondary" data-attribute100="${a.id}" ${save.atributos[a.id]>=4?'disabled':''}>${safe(a.nome)} · ${save.atributos[a.id]}/4 +</button>`).join('')}`;}
  function academic110(){const st=init190();newPanel('academic190','Portal acadêmico',`<div class="season-intro"><span>SEMANAS 5 E 6</span><h2>Semana dos Patrocinadores</h2><p>Desempenho ${st.stats.academico}%</p></div><div class="s190-entry"><b>Semana 5</b><p>Segunda: anúncio · terça: propostas · quarta e quinta: clubes · sexta: palestra e avaliação</p></div><div class="s190-entry"><b>Semana 6</b><p>Segunda: consulta acadêmica · sexta: Future Stars Gala · sábado: anúncio das famílias</p></div><div class="s190-entry"><b>Oportunidade profissional</b><small>${safe(C4_NAMES[save.flags.c4_contract]||'Ainda não escolhida')}${save.flags.c4_negotiated?' · condições em negociação':''}</small></div>${save.flags.c4_bea_transfer?'<div class="s190-entry"><b>Beatriz Rocha</b><small>Transferência informada · instituição de destino não divulgada</small></div>':''}${c4AgendaHtml()}`);}
  function end110(){const q=state110();snapshot110();const f=q.final;if(!f){chapters198();return;}screen='end110';drawerOpen=false;let body='';if(recapTab198==='overview'){body=`<div class="s190-grid">${[['Ranking inicial','#'+q.start.rank],['Ranking final','#'+f.rank],['Mutação','Nível '+f.level],['XP',f.stats.xp],['Domínio',f.stats.dominio+'%'],['Acadêmico',f.stats.academico+'%'],['Tempo ativo',f.activeMs?Math.max(1,Math.round(f.activeMs/60000))+' min':'Não medido'],['Proposta',C4_NAMES[f.flags.c4_contract]||'Não registrada']].map(([k,v])=>`<div class="s190-stat"><small>${safe(k)}</small><b>${safe(v)}</b></div>`).join('')}</div><h2>Acontecimentos</h2><p>Você participou da Semana dos Patrocinadores. ${f.flags.c4_parallel_evidence?'A investigação identificou critérios de avaliação além do ranking público.':''} ${f.flags.c4_bea_transfer?'O portal informou a transferência de Beatriz, sem destino divulgado.':''}</p>${c4AttributeHtml()}`;}else if(recapTab198==='bonds'){body=ALL_CAST.filter(c=>f.bonds[c.id]!==undefined).map(c=>{const a=f.bonds[c.id]-(q.start.bonds[c.id]??28),r=(f.romance[c.id]||0)-(q.start.romance[c.id]||0);return `<div class="s190-entry"><b>${safe(c.name)}</b><small>${a>=0?'+':''}${a} afinidade${C4_IDS.includes(c.id)?' · '+(r>=0?'+':'')+r+' romance':''}${f.relationship[c.id]?' · '+safe(f.relationship[c.id]):''}</small></div>`;}).join('');}else if(recapTab198==='activities'){body=f.activities.map(a=>`<div class="s190-entry"><b>${safe(a.title)}</b><small>${a.period==='gala'?'Gala':'Período livre'}</small></div>`).join('')+`<h2>Compromissos</h2>${Object.entries(f.commitments).map(([id,a])=>`<div class="s190-entry"><b>${safe(C4_EVENTS[id])}</b><small>${a.done?'Realizado':a.prior==='aceitou'||a.prior==='grupo'?'Pendente':'Sem compromisso prévio'}</small></div>`).join('')}`;}else body=f.decisions.map(h=>`<div class="s190-entry"><b>${safe(h.importantDecision.title)}</b><small>${safe(h.label)}</small></div>`).join('');layout(`<main class="panel-view"><div class="panel"><div class="kicker">CAPÍTULO IV · CONCLUÍDO</div><h1>A imagem perfeita</h1>${achievementFlash100.length?`<div class="trophy100 unlocked"><span>🏆</span><div><b>Conquista desbloqueada</b><p>${achievementFlash100.map(safe).join(' · ')}</p></div></div>`:''}<div class="recap198-tabs">${[['overview','Resumo'],['bonds','Vínculos'],['activities','Atividades'],['choices','Decisões']].map(([id,l])=>`<button class="${recapTab198===id?'primary':'secondary'}" data-recap198="${id}">${l}</button>`).join('')}</div>${body}<div class="chapter198-next"><small>A SEGUIR</small><h2>Capítulo V — O que ficou para trás</h2>${save.node==='c4_end'?'<button class="primary" data-action="start120">INICIAR CAPÍTULO V ›</button>':'<p>Disponível no menu de capítulos.</p>'}</div><div class="button-row"><button class="primary" data-action="achievements100">Conquistas</button><button class="secondary" data-action="export">Exportar save</button><button class="secondary" data-action="chains190">Reação em Cadeia</button><button class="secondary" data-action="chapters198">Capítulos</button>${save.checkpoints?.c4_start?'<button class="secondary" data-replay-act="c4_start">Revisitar em slot vazio</button>':''}<button class="secondary" data-action="menu">Menu principal</button></div></div></main>`);}


  // V1.3.2 — independent fifth chapter and persistent, history-grounded records.

  const isC6=()=>!!save?.node?.startsWith('c6_');
  const C6_FRAGMENTS={notas:['Anotações de Luka','O caderno contém uma anotação que Luka não recorda ter feito.'],promessa:['Compromisso esquecido','As mensagens de quinta mostram como um compromisso pessoal acabou esquecido.'],foto:['Fotografia contraditória','Uma imagem de quinta-feira contradiz a lembrança de Matteo.'],documento:['Duas lacunas','O documento do F-01 reapareceu entre dois horários que não se encaixam.'],video:['Registro audiovisual','Maya aparece perto do grupo antes da lacuna, sem que o registro prove sozinho o que ocorreu.'],noite:['A noite esquecida','A recuperação parcial trouxe de volta o registro de Nicolas.']};
  const C6_ECHOS=['clara','luka','maya','otavio','matteo','zoe','origin'];
  function state130(){const st=init190();return st.c6||={fragments:[],counts:{free1:0,free2:0,free3:0},activities:[],activeMs:0,complete:false,start:C3_COPY({rank:save.perfil.ranking_campus,stats:st.stats,bonds:save.bonds,romance:save.romance||{},social:save.social||{},level:st.level}),relationship:C3_COPY(st.c4?.relationship||{})};}
  function start130(){if(save?.node!=='c5_end'||!chapterComplete198(CHAPTERS_198[5]))return;snapshot120();state130();save.node='c6_start';if(!save.visited.includes(save.node))save.visited.push(save.node);save.lastUtterance=null;normalizeResources(save);save.recursos.vitalidade=Math.min(save.recursos.vitalidade_max,save.recursos.vitalidade+15);save.recursos.estresse=Math.max(0,save.recursos.estresse-15);snapshotAct();store();game();}
  function c6Partner(id){return state130().relationship[id]==='compromisso';}
  function c6Allowed(c){const q=state130(),f=save.flags;if(c.c6_before132!==undefined&&save.visited.includes('c6_clubes_terca')!==c.c6_before132)return false;if(c.c6_pick&&(q.counts[c.c6_pick]||0)>=2)return false;if(c.c6_level&&init190().level<c.c6_level)return false;if(c.c6_eq&&f[c.c6_eq.key]!==c.c6_eq.value)return false;if(c.c6_partner&&!c6Partner(c.c6_partner))return false;if(c.c6_confidant){const id=f.c5_confidant;return c.c6_confidant==='none'?!C5_FRIENDS.includes(id):id===c.c6_confidant;}if(c.c6_disclosure){const id=f.c5_maya_disclosed;return c.c6_disclosure==='other'?!['clara','luka','otavio'].includes(id):id===c.c6_disclosure;}if(c.c6_all_echo&&!C6_ECHOS.every(id=>save.visited.includes('c6_echo_'+id+'end')||id==='origin'&&save.visited.includes('c6_echo_origin_end')))return false;return true;}
  function apply130(c,to,repeated,changes){if(repeated)return;const q=state130(),st=init190(),f=save.flags;if(c?.c6_pick){q.counts[c.c6_pick]=(q.counts[c.c6_pick]||0)+1;q.returnHub=save.node;q.activities.push({id:to,title:SCENES[to].title,period:c.c6_pick});}for(const [k,d] of Object.entries(c?.stats190||{})){if(!(k in st.stats))continue;const from=st.stats[k];st.stats[k]=k==='xp'?Math.max(0,from+d):clampSocial(from+d);if(st.stats[k]!==from)changes.push({name:S190_NAMES[k],from,to:st.stats[k],type:'attribute'});}if(c?.c6_fragment&&!q.fragments.includes(c.c6_fragment))q.fragments.push(c.c6_fragment);if(c?.c6_chain)chain190(c.c6_chain[0],c.c6_chain[1],'VI',c.c6_chain[2]);if(to==='c6_maya_reveal'){adjustSocial119('maya','trust',-6,changes);chain190('maya_help','A melhor das intenções','VI','Maya admitiu que interferiu nas lembranças do grupo.');}if(to==='c6_separation'){f.c6_clara_away=true;f.c6_maya_away=true;}if(c?.c6_early_reward131&&c6Partner(c.c6_early_reward131)&&!f.c6_early_rewarded131&&!f.c6_support){const id=c.c6_early_reward131,from=romanceScore101(id);f.c6_early_rewarded131=true;save.romance[id]=clampSocial(from+3);if(save.romance[id]!==from)changes.push({name:c4Name(id),from,to:save.romance[id],type:'romance'});}if(c?.c6_support&&c6Partner(c.c6_support)&&c.c6_support!=='maya'&&!f.c6_early_rewarded131){const id=c.c6_support,from=romanceScore101(id);save.romance[id]=clampSocial(from+3);if(save.romance[id]!==from)changes.push({name:c4Name(id),from,to:save.romance[id],type:'romance'});}if(c?.c6_finish&&!q.complete){c6RankFinish();q.complete=true;f.c6_nicolas_alive=true;}}
  function c6RankFinish(){const st=init190(),q=state130();const calc=a=>.25*a.dominio+.20*a.popularidade+.20*a.publica+.15*a.comercial+.10*a.academico+.10*a.midia;const d=calc(st.stats)-calc(q.start.stats);const reserved=st.ranking.filter(x=>x.pos===6||x.transferred||x.castId==='beatriz'||x.name==='Beatriz Rocha');const others=st.ranking.filter(x=>!reserved.includes(x)).map(x=>({...x,score:100-x.pos+(x.isPlayer?d*1.5:0)})).sort((a,b)=>b.score-a.score||a.pos-b.pos);let i=0;st.ranking=Array.from({length:100},(_,j)=>{const pos=j+1,x=reserved.find(r=>r.pos===pos)||others[i++];return {...x,pos,tag:pos===6||x.transferred?x.tag:getRankTier(pos),delta:x.pos-pos};});const player=st.ranking.find(x=>x.isPlayer);if(player){save.perfil.ranking_campus=player.pos;save.lastRankDelta=q.start.rank-player.pos;}}
  function snapshot130(){const q=save?.season190?.c6;if(!q?.complete||q.final)return;const st=save.season190;q.final=C3_COPY({rank:save.perfil.ranking_campus,stats:st.stats,level:st.level,bonds:save.bonds,romance:save.romance||{},social:save.social||{},flags:save.flags,activities:q.activities,fragments:q.fragments,activeMs:q.activeMs,decisions:save.history.filter(h=>h.from?.startsWith('c6_')&&h.importantDecision)});}
  function progress130(){return [['c6_start',2],['c6_caldwell',15],['c6_meeting',28],['c6_wake',42],['c6_photo',49],['c6_second_wake',57],['c6_otavio_intro',63],['c6_maya_reveal',73],['c6_echo_hub',80],['c6_return',89],['c6_separation',94],['c6_post',99],['c6_end',100]].reduce((a,[k,v])=>save.visited.includes(k)?v:a,0);}
  function fragments130(){const q=state130(),hasPromise=C5_FRIENDS.includes(save.flags.c5_confidant),available=hasPromise?6:5;return `<div class="s190-entry"><h2>Fragmentos de memória · ${q.fragments.length}/${available}</h2><p class="fine">As lembranças não apagam o histórico do jogador.</p>${Object.entries(C6_FRAGMENTS).filter(([id])=>id!=='promessa'||hasPromise).map(([id,[name,desc]])=>`<details class="s190-section"><summary>${q.fragments.includes(id)?'◆ '+safe(name):'🔒 Fragmento desconhecido'}</summary><p>${q.fragments.includes(id)?safe(desc):'Ainda não reconstruído.'}</p></details>`).join('')}</div>`;}

  // A prévia usa os diálogos e estilos da campanha, com histórico local isolado.
  let preview132=null;
  function canPreview132(){
    return !!(save && chapterComplete198(CHAPTERS_198[6]) && DATA.preview7?.c7_start);
  }
  function startPreview132(){
    if(!canPreview132())return;
    const f=save.season190?.c6?.final?.flags||save.flags||{};
    const route=['extrato','presenca','avaliacao'].includes(f.c6_final_question)?f.c6_final_question:'extrato';
    const conditions=new Set([route,'default']);
    if(f.c6_clara_late===true)conditions.add('late');
    if(f.c6_clara_late===false)conditions.add('known');
    if(f.c6_offer==='recusou')conditions.add('refused');
    if(f.c6_offer==='interesse')conditions.add('interested');
    if(save.visited.includes('c3_act_dante'))conditions.add('oldDante');
    if(f.c6_date132==='luka')conditions.add('luka_date');
    if(f.c6_contato132==='maya')conditions.add(f.c6_limite132==='intermediario'?'maya_space':'maya_close');
    preview132={node:'c7_start',line:'',trail:[],route,conditions};
    showPreview132();
  }
  function previewChoices132(n){
    return n.choices.filter(c=>!c.route||c.route===preview132.route);
  }
  function stepPreview132(i){
    if(!canPreview132()||!preview132||screen!=='preview132')return;
    const p=preview132, c=previewChoices132(DATA.preview7[p.node])[i];
    if(!c||!DATA.preview7[c.to])return;
    p.trail.push({node:p.node,line:p.line});
    p.node=c.to;
    p.line=c.speech||'';
    showPreview132();
  }
  function showPreview132(){
    if(!preview132||!canPreview132()){chapters198();return;}
    screen='preview132';drawerOpen=false;
    const p=preview132,n=DATA.preview7[p.node],first=!p.trail.length;
    const variant=n.variants?.find(v=>p.conditions.has(v.case)||p.trail.some(step=>step.node===v.case));
    const lines=[p.line?'VOCÊ: — '+p.line:'',n.text,variant?.text,n.textAfterDynamic].filter(Boolean);
    const opts=previewChoices132(n);
    const buttons=opts.map((c,i)=>`<button type="button" class="choice" data-pv132="${i}"><span class="choice-num">${i+1}</span><span>${safe(c.label)}</span><span class="choice-arrow">↗</span></button>`).join('');
    const ending=`<div class="preview-end132"><div class="kicker">FIM DA PRÉVIA</div><h3>O sexto nome</h3><p>O capítulo VII continua em produção. Seu progresso permanece no fim do VI.</p><div class="button-row"><button class="primary" data-action="back132">Voltar ao resumo do VI</button><button class="secondary" data-action="preview132">Jogar a prévia de novo</button></div></div>`;
    layout(`<main class="play-view preview132"><div class="play-content">
      <div class="preview-head132"><span>PRÉVIA · CAPÍTULO VII</span><b>O sexto nome</b></div>
      <div class="story-meta"><div><h2 tabindex="-1">${safe(n.title)}</h2><p>${safe(n.stage)} • ${safe(n.time)}</p></div></div>
      <section class="story-window"><div class="story-scroll">${lines.map(formatNarrative).join('')}</div>
        ${buttons?`<div class="choices">${buttons}</div>`:ending}
        <div class="story-bottom">${first?'<span>Sem gravação na partida</span>':'<button data-action="previous132">‹ VOLTAR UMA CENA</button>'}${buttons?'<button data-action="back132">SAIR DA PRÉVIA</button>':''}</div>
      </section></div></main>`);
    window.scrollTo?.(0,0);
    root.querySelector('.preview132 h2')?.focus?.({preventScroll:true});
  }

  function end130(){snapshot130();const q=state130(),f=q.final||{fragments:q.fragments,flags:save.flags,stats:init190().stats,level:init190().level,decisions:[],activities:q.activities,rank:save.perfil.ranking_campus,bonds:save.bonds,romance:save.romance||{}};screen='end130';drawerOpen=false;layout(`<main class="panel-view"><div class="panel"><div class="kicker">CAPÍTULO VI · CONCLUÍDO</div><h1>Horas perdidas</h1>${fragments130()}<h2>Consequências</h2><p>${f.flags.c6_clara_late?'Clara descobriu tardiamente o que aconteceu na Semana das Famílias.':'Clara retomou a verdade que conhecia desde a Semana das Famílias.'} O grupo se dividiu após a revelação de Maya.</p><div class="s190-grid"><div class="s190-stat"><small>Rank</small><b>#${f.rank}</b></div><div class="s190-stat"><small>XP</small><b>${f.stats.xp}</b></div><div class="s190-stat"><small>Domínio</small><b>${f.stats.dominio}%</b></div></div><details class="s190-section"><summary>Atividades · ${f.activities.length}</summary>${f.activities.map(a=>`<div class="s190-entry"><b>${safe(a.title)}</b><small>${safe(a.period)}</small></div>`).join('')||'<p>Nenhuma atividade opcional.</p>'}</details><details class="s190-section"><summary>Decisões importantes · ${f.decisions.length}</summary>${f.decisions.map(h=>`<div class="s190-entry"><b>${safe(h.importantDecision.title)}</b><small>${safe(h.label)}</small></div>`).join('')}</details><p class="fine">Tempo ativo: ${f.activeMs?Math.max(1,Math.round(f.activeMs/60000))+' min':'não medido'}</p><h2>Vínculos</h2>${C5_FRIENDS.map(id=>`<div class="s190-entry"><b>${safe(c4Name(id))}</b><small>${(f.bonds[id]||0)-(q.start.bonds[id]||0)>=0?'+':''}${(f.bonds[id]||0)-(q.start.bonds[id]||0)} afinidade${q.relationship?.[id]==='compromisso'?' · Romance '+(q.start.romance?.[id]??0)+' → '+(f.romance?.[id]??0):''}</small></div>`).join('')}<div class="chapter198-next"><small>A SEGUIR</small><h2>Capítulo VII — O sexto nome</h2><p>Uma página solta numa revista de astronomia. Uma pergunta que Dante já ouviu antes.</p><button type="button" class="primary" data-action="preview132">Jogar a prévia do capítulo VII ›</button><p class="fine">Abertura em produção. As escolhas desta prévia não alteram sua partida.</p></div><div class="button-row"><button class="primary" data-action="achievements100">Conquistas</button><button class="secondary" data-action="journal">Diário</button><button class="secondary" data-action="export">Exportar save</button><button class="secondary" data-action="chapters198">Capítulos</button><button class="secondary" data-action="menu">Menu principal</button></div></div></main>`);}
  function academic130(){newPanel('academic190','Portal acadêmico',`<div class="season-intro"><span>SEMANAS 9 E 10</span><h2>Horas perdidas</h2><p>Desempenho ${init190().stats.academico}%</p></div><div class="s190-entry"><b>Semana 9</b><p>Segunda a quarta · Aulas e clubes<br>Terça · Convocação<br>Quinta · Exposição e reunião<br>Sexta · Aulas regulares</p></div><div class="s190-entry"><b>Semana 10</b><p>Atividades e consultas acadêmicas · Reuniões independentes do grupo</p></div>${fragments130()}`);}

  const isC5=()=>!!save?.node?.startsWith('c5_');
  const C5_LIMIT={free1:2,free2:2,free3:2,invest:2,party:1};
  const C5_FRIENDS=['clara','luka','maya','otavio','matteo','zoe'];
  function state120(){const st=init190();return st.c5||={counts:{free1:0,free2:0,free3:0,invest:0,party:0},activities:[],quiz:0,activeMs:0,complete:false,relationship:C3_COPY(st.c4?.relationship||{}),start:C3_COPY({rank:save.perfil.ranking_campus,stats:st.stats,bonds:save.bonds,romance:save.romance||{},social:save.social||{},level:st.level,attributes:save.atributos})};}
  function start120(){if(save?.node!=='c4_end'||!chapterComplete198(CHAPTERS_198[4]))return;snapshot110();state120();save.node='c5_start';if(!save.visited.includes(save.node))save.visited.push(save.node);save.lastUtterance=null;normalizeResources(save);save.recursos.vitalidade=Math.min(save.recursos.vitalidade_max,save.recursos.vitalidade+15);save.recursos.estresse=Math.max(0,save.recursos.estresse-15);snapshotAct();store();game();}
  function c5Peer(a,b){const npc=ALL_CAST.find(x=>x.id===a),r=npc?.relations?.find(x=>x.targetId===b);return r?peerScore119(a,r):30;}
  function c5Confirmed(id){return state120().relationship[id]==='compromisso';}
  function c5Open(id){const q=state120();const a=save.season190?.c3?.affective?.[id];return romanceAvailable(id)&&(c5Confirmed(id)||(q.relationship[id]!=='amizade'&&!Object.values(q.relationship).includes('compromisso')&&a?.response==='aberto'&&romanceScore101(id)>0));}
  function c5CanEvolve(n){const st=init190();return n===2?st.level<2&&st.stats.xp>=100&&st.stats.dominio>=20:n===3&&st.level===2&&st.stats.xp>=250&&st.stats.dominio>=45;}
  function c5Allowed(c){const q=state120(),f=save.flags;
    if(c.c5_familyFollow!==undefined){const ids=C4_IDS.filter(id=>save.season190?.c4?.relationship?.[id]==='compromisso');if(c.c5_familyFollow==='none'?ids.length===1:ids.length!==1||ids[0]!==c.c5_familyFollow)return false;}
    if(c.c5_pick&&(q.counts[c.c5_pick]||0)>=C5_LIMIT[c.c5_pick])return false;
    if(c.c5_min&&(q.counts[c.c5_min.key]||0)<c.c5_min.min)return false;
    if(c.c5_missing&&f[c.c5_missing])return false;if(c.c5_all&&!c.c5_all.every(k=>f[k]))return false;
    if(c.c5_support&&f.c5_supporter!==c.c5_support)return false;if(c.c5_guestReq&&!c.c5_guestReq.every(id=>q.guests?.includes(id)))return false;
    if(c.c5_evolve&&!c5CanEvolve(c.c5_evolve))return false;
    if(c.c5_interest&&(!c5Open(c.c5_interest.id)||!SCENES[save.node]?.people?.includes(c.c5_interest.id)))return false;
    if(c.c5_bond&&(!c5Confirmed(c.c5_bond)||(c.c5_bond==='clara'&&!f.c5_attend_clara)))return false;
    return true;
  }
  function apply120(c,to,repeated,changes){const st=init190(),q=state120(),f=save.flags;if(repeated)return;
    if(c?.c5_pick){q.counts[c.c5_pick]=(q.counts[c.c5_pick]||0)+1;q.returnHub='c5_'+c.c5_pick;q.activities.push({id:to,title:SCENES[to].title,period:c.c5_pick});}
    for(const [k,d] of Object.entries(c?.stats190||{})){if(!(k in st.stats))continue;const from=st.stats[k];st.stats[k]=k==='xp'?Math.max(0,from+d):clampSocial(from+d);if(st.stats[k]!==from)changes.push({name:S190_NAMES[k],from,to:st.stats[k],type:'attribute'});}
    if(c?.c5_evolve&&c5CanEvolve(c.c5_evolve)){const from=st.level;st.level=c.c5_evolve;st.pe=(st.pe||0)+1;changes.push({name:st.level===3?'Nível III — Expansão':'Nível II — Controle',from,to:st.level,type:'level'});if(st.level===3)f.c5_level3=true;chain190('mutation','A primeira manifestação','V','Hart aprovou a etapa '+(st.level===3?'de Expansão.':'de Controle.'));}
    if(c?.c5_interest&&c5Open(c.c5_interest.id)&&SCENES[save.node]?.people?.includes(c.c5_interest.id)){const {id,points}=c.c5_interest;const from=romanceScore101(id);save.romance[id]=clampSocial(from+points);if(save.romance[id]!==from)changes.push({name:c4Name(id),from,to:save.romance[id],type:'romance'});}
    if(c?.c5_quiz===true)q.quiz++;
    if(c?.c5_chain)chain190(c.c5_chain[0],c.c5_chain[1],'V',c.c5_chain[2]);
    if(to==='c5_maya_clara')chain190('maya_help','A melhor das intenções','V','Maya usou sua mutação sem autorização ao tentar consolar Clara.');
    if(to==='c5_bea_report'||to==='c5_family_follow')chain190('bea_case','A última da lista','V','A família de Beatriz informou que não recebeu notícias sobre o destino dela.');
    if(to==='c5_past')chain190('clara_matteo','O que deixamos para trás','V','Matteo contou que Augusto o pressionou a abandonar a apresentação.');
    if(to==='c5_otavio_past')chain190('otavio_present','Quem esteve presente','V','Otávio falou sobre o acidente que ainda o afeta.');
    if(to==='c5_player_support'){f.c5_supporter=C5_FRIENDS.slice().sort((a,b)=>((save.bonds[b]||0)+socialFor(b).trust)-((save.bonds[a]||0)+socialFor(a).trust))[0];}
    if(to==='c5_autonomy'){const a=c5Peer('maya','luka'),b=c5Peer('maya','clara');f.c5_maya_stance=(f.c5_maya_disclosed==='luka'&&Math.abs(a-b)<12)?'reservada':a>=b?'luka':'clara';}
    if(to==='c5_party_start'){
      const mode=f.c5_invite_mode;const cm=c5Peer('clara','matteo'),mc=c5Peer('matteo','clara');
      f.c5_attend_clara=cm>=8&&(mode==='both'||mode==='clara'||cm>=18||c5Peer('clara','luka')>=82);
      f.c5_attend_matteo=mc>=8&&(mode==='both'||mode==='matteo'||mc>=18||c5Peer('matteo','zoe')>=75);
      // Invited characters decide independently; familiar guests come if their earlier activities were visited.
      f.c5_guest_kieran=save.visited.includes('c4_act_clara')||save.visited.includes('c5_duo_child_end');
      f.c5_guest_sienna=save.visited.includes('c4_zoe_work')||save.visited.includes('c5_duo_art_end');
      f.c5_guest_brenda=save.visited.includes('c3_act_matteo')||save.visited.includes('c5_duo_sport_end');
      f.c5_guest_mila=save.visited.includes('c4_act_maya')||save.visited.includes('c5_duo_quiz_end');
      f.c5_guest_enzo=save.visited.includes('c4_sports')||save.visited.includes('c4_act_luka');f.c5_guest_marcus=f.c5_guest_enzo||save.visited.includes('c4_act_otavio')||save.visited.includes('c5_duo_sport_end');
      q.guests=['luka','otavio','maya','zoe','dante','valerie',...['clara','matteo'].filter(id=>f['c5_attend_'+id]),...['kieran','sienna','brenda','mila','enzo','marcus'].filter(id=>f['c5_guest_'+id])];
      f.c5_party_pair=f.c5_attend_matteo?(c5Peer('otavio','matteo')<25?'tensa':'aberta'):'ausente';f.c5_party=true;
    }
    if(/^c5_confide_(clara|luka|maya|otavio|matteo|zoe)$/.test(to)){const id=to.split('_').at(-1);f['c5_trust_'+id]=socialFor(id).trust>=38;}
    if(to==='c5_post')f.c5_focus=save.perfil.origem==='confidencial'?'origin':st.stats.suspeita>=55?'invest':st.level>=3?'level':save.perfil.ranking_campus<=15?'rank':st.stats.vought>=55?'vought':'potential';
    if(c?.c5_finish&&!q.complete){c5RankFinish();q.complete=true;}
  }
  function c5RankFinish(){const st=init190(),q=state120();const calc=a=>.25*a.dominio+.20*a.popularidade+.20*a.publica+.15*a.comercial+.10*a.academico+.10*a.midia;const d=calc(st.stats)-calc(q.start.stats);const reserved=st.ranking.filter(x=>x.pos===6||x.transferred||x.castId==='beatriz'||x.name==='Beatriz Rocha');const others=st.ranking.filter(x=>!reserved.includes(x)).map(x=>({...x,score:100-x.pos+(x.isPlayer?d*1.5:0)})).sort((a,b)=>b.score-a.score||a.pos-b.pos);let i=0;st.ranking=Array.from({length:100},(_,j)=>{const pos=j+1,x=reserved.find(r=>r.pos===pos)||others[i++];return {...x,pos,tag:pos===6||x.transferred?x.tag:getRankTier(pos),delta:x.pos-pos};});const player=st.ranking.find(x=>x.isPlayer);if(player){save.perfil.ranking_campus=player.pos;save.lastRankDelta=q.start.rank-player.pos;}}
  function snapshot120(){const q=save?.season190?.c5;if(!q?.complete||q.final)return;const st=save.season190;q.final=C3_COPY({rank:save.perfil.ranking_campus,stats:st.stats,level:st.level,bonds:save.bonds,romance:save.romance||{},social:save.social||{},flags:save.flags,attributes:save.atributos,activities:q.activities,relationship:q.relationship,guests:q.guests||[],quiz:q.quiz,activeMs:q.activeMs,decisions:(save.history||[]).filter(h=>h.from?.startsWith('c5_')&&h.importantDecision)});}
  function progress120(){return [['c5_start',2],['c5_family_gate',10],['c5_augusto',18],['c5_maya_clara',25],['c5_free1',32],['c5_free2',39],['c5_invest_start',48],['c5_train_intro',58],['c5_past',64],['c5_free3',70],['c5_f01_meet',77],['c5_invite',81],['c5_party_start',85],['c5_otavio_past',91],['c5_confide_gate',94],['c5_post',99],['c5_end',100]].reduce((v,[id,n])=>save.visited.includes(id)?n:v,0);}
  function academic120(){const st=init190();newPanel('academic190','Portal acadêmico',`<div class="season-intro"><span>SEMANAS 7 E 8</span><h2>Semana das Famílias</h2><p>Desempenho ${st.stats.academico}%</p></div><div class="s190-entry"><b>Semana 7</b><p>Segunda: anúncio · terça: visita e mostra · quarta e quinta: clubes · sexta: consultas acadêmicas</p></div><div class="s190-entry"><b>Semana 8</b><p>Segunda: avaliação de Hart · quarta: período livre · sexta: biblioteca · sábado: confraternização</p></div>${save.flags.c5_family_done?`<div class="s190-entry"><b>Lembrança de casa</b><p>${safe(save.flags.c5_gift||'')}</p></div>`:''}${c4AttributeHtml()}`);}
  function album120(){if(!save){menu();return;}const v=save.visited||[],f=save.flags||{},items=[];const add=(chapter,title,desc,people=[])=>items.push({chapter,title,desc,people});
    if(v.includes('pessoal_clara'))add('Prólogo','A fotografia de Clara','Clara mostrou uma lembrança antiga de sua amizade com Matteo.',['clara']);if(v.includes('c1_act_zoe'))add('I','Além da fotografia perfeita','Zoe e Sienna mostraram fotos do campus durante a atividade.',['zoe','sienna']);if(v.includes('c2_archive'))add('II','A fotografia da mostra antiga','Nicolas aparece no registro público da mostra de desenvolvimento.');
    if(v.includes('c3_photo_r1')||v.includes('c3_photo_r2'))add('III','Campus After Hours',f.c3_photo==='parcial'?'Uma fotografia de quem quis participar.':'Uma fotografia espontânea no fim do festival.',f.c3_photo==='espontanea'?C5_FRIENDS:[]);
    if(v.includes('c4_gala_close'))add('IV','Future Stars Gala','Lembrança da noite da gala. O evento terminou com uma pergunta sobre Beatriz.');
    if(f.c5_family_done)add('V','Uma lembrança de casa',f.c5_gift||'Objeto recebido na visita.');
    if(v.includes('c5_party_food_r2')&&f.c5_table_photo)add('V','A mesa no jardim','Registro da mesa antes de começar o jogo de perguntas.');
    if(v.includes('c5_photo_yes'))add('V','Uma noite só nossa','Fotografia de quem aceitou participar. Estudantes presentes na festa:',save.season190?.c5?.guests||[]);
    newPanel('album120','Álbum da temporada',`<p class="fine">Registros e lembranças desta partida. As imagens não foram geradas; cada cartão guarda a descrição do acontecimento.</p><div class="album120-grid">${items.map(a=>`<article class="s190-entry album120-card"><div class="album120-icon">◈</div><small>CAPÍTULO ${safe(a.chapter)}</small><h2>${safe(a.title)}</h2><p>${safe(a.desc)}</p>${a.people.length?`<small>${a.people.map(id=>safe(c4Name(id))).join(' · ')}</small>`:''}</article>`).join('')||'<p>As lembranças aparecerão conforme forem vividas.</p>'}</div>`);}
  function end120(){const q=save?.season190?.c5;if(!q?.complete){chapters198();return;}snapshot120();const f=q.final;screen='end120';drawerOpen=false;let body='';
    if(recapTab198==='overview')body=`<div class="s190-grid">${[['Ranking inicial','#'+q.start.rank],['Ranking final','#'+f.rank],['Mutação','Nível '+f.level],['XP',f.stats.xp],['Domínio',f.stats.dominio+'%'],['Tempo ativo',f.activeMs?Math.max(1,Math.round(f.activeMs/60000))+' min':'Não medido'],['Jogo de perguntas',f.quiz+'/4']].map(([k,v])=>`<div class="s190-stat"><small>${safe(k)}</small><b>${safe(v)}</b></div>`).join('')}</div><h2>Acontecimentos</h2><p>${f.flags.c5_family_done?'Sua família visitou o campus. ':''}${f.flags.c5_f01?'O grupo encontrou a referência ao programa F-01. ':''}${f.flags.c5_bea_family?'A família de Beatriz ainda procura respostas. ':''}${f.flags.c5_bond_milestone?'O vínculo com '+safe(c4Name(f.flags.c5_bond_milestone))+' recebeu um novo marco.':''}</p>`;
    else if(recapTab198==='bonds')body=C5_FRIENDS.map(id=>{const a=(f.bonds[id]||0)-(q.start.bonds[id]||0),r=(f.romance[id]||0)-(q.start.romance[id]||0);return `<div class="s190-entry"><b>${safe(c4Name(id))}</b><small>${a>=0?'+':''}${a} afinidade${C4_IDS.includes(id)?' · '+(r>=0?'+':'')+r+' romance':''}${f.relationship[id]==='compromisso'?' · Relacionamento confirmado':''}</small></div>`;}).join('');
    else if(recapTab198==='activities')body=f.activities.map(a=>`<div class="s190-entry"><b>${safe(a.title)}</b><small>${safe(a.period)}</small></div>`).join('')+`<h2>Confraternização</h2><p>${f.guests.map(id=>safe(c4Name(id))).join(' · ')}</p>`;
    else body=f.decisions.map(h=>`<div class="s190-entry"><b>${safe(h.importantDecision.title)}</b><small>${safe(h.label)}</small></div>`).join('');
    layout(`<main class="panel-view"><div class="panel"><div class="kicker">CAPÍTULO V · CONCLUÍDO</div><h1>O que ficou para trás</h1><div class="recap198-tabs">${[['overview','Resumo'],['bonds','Vínculos'],['activities','Atividades'],['choices','Decisões']].map(([id,l])=>`<button class="${recapTab198===id?'primary':'secondary'}" data-recap198="${id}">${l}</button>`).join('')}</div>${body}<div class="chapter198-next"><small>A SEGUIR</small><h2>Capítulo VI — Horas perdidas</h2><button class="primary" data-action="start130">Iniciar Capítulo VI</button></div><div class="button-row"><button class="primary" data-action="achievements100">Conquistas</button><button class="secondary" data-action="album120">Álbum da temporada</button><button class="secondary" data-action="export">Exportar save</button><button class="secondary" data-action="chains190">Reação em Cadeia</button><button class="secondary" data-action="chapters198">Capítulos</button><button class="secondary" data-action="menu">Menu principal</button></div></div></main>`);}
  TROPHIES100.push(
    ['c5',5,'O que ficou para trás','Conclua o Capítulo V.',s=>s.visited?.includes('c5_end')],
    ['family5',5,'Laços de família','Participe da visita familiar.',s=>s.flags?.c5_family_done],
    ['level3',5,'Além do controle','Alcance o Nível III da mutação.',s=>(s.season190?.level||0)>=3],
    ['inferno5',5,'Um sobrenome de peso','Conheça Augusto Valença.',s=>s.visited?.includes('c5_augusto')],
    ['past5',5,'Velhos tempos','Conheça o passado de Clara e Matteo.',s=>s.visited?.includes('c5_past')],
    ['duo5',5,'Além das diferenças','Conclua a oficina com Zoe e Otávio.',s=>s.visited?.includes('c5_duo_art_end')],
    ['party5',5,'Uma noite só nossa','Participe da confraternização.',s=>s.flags?.c5_party],
    ['quiz5',5,'Conheço vocês muito bem','Acerte todas as perguntas do jogo.',s=>s.season190?.c5?.quiz===4],
    ['album5',5,'Uma lembrança para guardar','Registre a fotografia da confraternização.',s=>s.visited?.includes('c5_photo_yes')],
    ['gift5',5,'De onde eu vim','Receba a lembrança da família.',s=>s.flags?.c5_family_done&&!!s.flags?.c5_gift],
    ['f015',5,'Um nome no papel','Confirme a existência do programa F-01.',s=>s.flags?.c5_f01,true],
    ['otavio5',5,'O que não foi dito','Ouça a história de Otávio.',s=>s.visited?.includes('c5_otavio_past'),true]);

  const S190_NAMES={dominio:'Domínio da mutação',academico:'Desempenho acadêmico',cooperacao:'Cooperação',popularidade:'Popularidade',publica:'Reputação pública',credibilidade:'Credibilidade',controversia:'Controvérsia',comercial:'Valor comercial',midia:'Presença na mídia',vought:'Confiança da Vought',suspeita:'Suspeita institucional',xp:'XP de mutação'};
  const END_KEYS={'A Estrela da Vought':'estrela','O Inconformado':'inconformado','O Estrategista':'estrategista','O Fantasma':'fantasma','O Pacto':'pacto','A Anomalia':'anomalia'};
  const POWER_SKILLS={hemocinese:['Pulso Carmesim','Chicote Carmesim','Assinatura Vital','Restauração avançada','Ascensão Carmesim'],superforca:['Força ampliada','Controle de intensidade','Resistência ampliada','Adaptação corporal','Potencial titânico'],tecnopatia:['Sensibilidade digital','Interface fictícia','Coordenação de sistemas simulados','Percepção tecnológica','Nexus avançado'],telecinese:['Suspensão','Precisão espacial','Órbita múltipla','Campo espacial','Campo avançado'],troca_corpo:['Alternância de formas','Transição estável','Adaptação das formas','Fluidez avançada','Domínio das formas'],eletrocinese:['Pulso luminoso','Controle energético','Projeções complexas','Percepção energética','Aura avançada'],umbracinese:['Formas sombrias','Projeção estável','Escultura umbral','Energia própria','Domínio umbral'],criocinese:['Cristal básico','Controle térmico','Estrutura cristalina','Adaptação térmica','Domínio glacial'],campos_forca:['Barreira básica','Barreira direcionada','Estruturas simultâneas','Campo adaptável','Égide coletiva'],duplicacao:['Duplicata','Coordenação','Múltiplas cópias','Autonomia limitada','Consciência compartilhada'],ilusionismo:['Miragem','Projeção detalhada','Ilusão multissensorial','Cenário complexo','Domínio perceptivo']};
  function init190(){if(save.season190)return save.season190;const r=reputation(); const rank=save.perfil.ranking_campus; const original=buildFullRankingList();const missing=original.findIndex(r=>r.missing);if(missing>=0&&missing!==5){const swapped=original[5];original[5]={...original[missing],pos:6};original[missing]={...swapped,pos:missing+1};if(swapped.isPlayer)save.perfil.ranking_campus=missing+1;} const a=save.atributos||{};const st=save.season190={stats:{xp:0,dominio:Math.min(18,8+(a.controle||1)*2),academico:50,cooperacao:40,popularidade:r.popularidade,publica:r.aprovacao,credibilidade:r.credibilidade,controversia:r.controversia,comercial:Math.round((r.popularidade+r.aprovacao)/2),midia:35,vought:r.aprovacao,suspeita:r.controversia},level:1,pe:0,free:{tue:0,fri:0},known:CAST.map(c=>c.id),knowledge:[],applied:[],chains:{},notes:{},grades:{},ranking:original.map(row=>({...row,delta:0})),rankBase:rank,baseScore:null,rankDone:false,relationships:{},chapterComplete:false};const a0=st.stats;st.baseScore=.25*a0.dominio+.20*a0.popularidade+.20*a0.publica+.15*a0.comercial+.10*a0.academico+.10*a0.midia;return st;}
  const CHAPTERS_198=[
    {id:0,title:'Prólogo',start:'origem_roteador',end:'end',published:true},
    {id:1,title:'Bem-vindo ao espetáculo',start:'c1_morning',end:'c1_end',published:true},
    {id:2,title:'O preço de subir',start:'c2_start',end:'c2_end',published:true},
    {id:3,title:'Fora dos holofotes',start:'c3_start',end:'c3_end',published:true},{id:4,title:'A imagem perfeita',start:'c4_start',end:'c4_end',published:true},
    {id:5,title:'O que ficou para trás',start:'c5_start',end:'c5_end',published:true},{id:6,title:'Horas perdidas',start:'c6_start',end:'c6_end',published:true},
    {id:7,title:'O sexto nome',published:false},{id:8,title:'O preço da verdade',published:false},
    {id:9,title:'A última avaliação',published:false},{id:10,title:'Quem somos quando ninguém está olhando',published:false}
  ];
  let recapTab198='overview', readingClock198=null;
  function chapterAvailable198(c){return !!(c.published&&SCENES[c.start]&&SCENES[c.end]);}
  function chapterComplete198(c,state=save){return !!(state&&(c.id===0?(state.node==='end'||state.prologueEnding||state.visited?.includes('end')):(state.node===c.end||state.visited?.includes(c.end)||(c.id===1&&state.season190?.chapterComplete))));}
  function chapterState198(c){if(!chapterAvailable198(c))return 'future';if(chapterComplete198(c))return 'done';if(!save)return c.id===0?'new':'locked';if(c.id===0||save.node?.startsWith('c'+c.id+'_'))return 'current';return chapterComplete198(CHAPTERS_198[c.id-1])?'ready':'locked';}
  // V1.3.2 — restore full chapter checkpoints, never synthesize lost progress.
  let restart112=null;
  function chapterOf112(node){const m=/^c(\d+)_/.exec(node||'');return m?Number(m[1]):0;}
  function currentChapter112(){return CHAPTERS_198.find(c=>c.id===chapterOf112(save?.node));}
  function validCheckpoint112(source,id){
    const cp=source?.checkpoints?.[id];
    if(!cp||cp.game!=='genv-campus-godolkin'||cp.node!==id||!SCENES[id]||!source.visited?.includes(id))return null;
    if(!cp.perfil||typeof cp.perfil.nome!=='string'||!cp.atributos||!cp.flags||!cp.bonds||!Array.isArray(cp.history)||!Array.isArray(cp.visited)||!cp.visited.includes(id))return null;
    const ch=chapterOf112(id);
    if(ch>0&&(!cp.season190?.stats||!Array.isArray(cp.season190.ranking)))return null;
    for(let j=2;j<=ch;j++)if(!cp.season190['c'+j])return null;
    if(cp.visited.some(n=>chapterOf112(n)>ch)||cp.history.some(h=>chapterOf112(h.to)>ch))return null;
    if(!Array.isArray(source.history)||cp.history.length>source.history.length||!cp.history.every((h,i)=>h.from===source.history[i]?.from&&h.to===source.history[i]?.to&&h.label===source.history[i]?.label))return null;
    return cp;
  }
  function restartable112(c){return !!(save&&c&&chapterAvailable198(c)&&['current','done'].includes(chapterState198(c))&&validCheckpoint112(save,c.start));}
  function emptySlots112(){try{return [1,2,3].filter(n=>n!==slot&&localStorage.getItem(SAVE_KEY+n)===null);}catch{return [];}}
  function checkpointCopy112(source,id,target,collection){
    const cp=validCheckpoint112(source,id);if(!cp)return null;
    const result=C3_COPY(cp);delete result.checkpoints;
    // Only snapshots already reached at the selected point belong to the new timeline.
    result.checkpoints={};
    for(const key of Object.keys(source.checkpoints||{})){
      if(!result.visited.includes(key))continue;
      const earlier=validCheckpoint112(source,key);
      if(!earlier||earlier.history.length>cp.history.length||earlier.visited.some(n=>!result.visited.includes(n)))continue;
      const clean=C3_COPY(earlier);delete clean.checkpoints;result.checkpoints[key]=clean;
    }
    if(source.perfil?.familia121?.confirmed)result.perfil.familia121=C3_COPY(source.perfil.familia121);
    result.slot=target;result.version=DATA.meta.version;result.updated=Date.now();
    result.achievements100={...collection};normalizeResources(result);return result;
  }
  function clearTimelineUI112(){readingClock198=null;chainFlash=null;rankFlash=null;memoryFlash=[];achievementFlash100=[];clearTimeout(chainTimer);clearTimeout(rankTimer);clearTimeout(memoryTimer);chainSelected=null;mapSelected=null;phoneApp='home';phoneContact='';recapTab198='overview';drawerOpen=false;}
  function requestRestart112(id){const c=CHAPTERS_198.find(x=>x.id===id);if(!restartable112(c))return;restart112={id,slot};restartView112();}
  function restartView112(){const c=CHAPTERS_198.find(x=>x.id===restart112?.id);if(restart112?.slot!==slot||!restartable112(c)){restart112=null;chapters198();return;}screen='restart112';drawerOpen=false;const name=c.id===0?'o prólogo':'o Capítulo '+['','I','II','III','IV','V','VI','VII','VIII','IX','X'][c.id];const empty=emptySlots112();layout(`<main class="panel-view"><div class="panel"><div class="kicker">LINHAS DO TEMPO · RESTAURAÇÃO</div><h1>Recomeçar ${name}?</h1><p>Você voltará ao início de <b>${safe(c.title)}</b> no slot ${slot}. Todo o progresso deste capítulo e dos posteriores será descartado: decisões, atributos, vínculos, mensagens, ranking, evidências e resultados. As conquistas permanentes e a galeria de finais serão preservadas neste navegador.</p><section class="extra-panel"><h2>Proteger a partida atual</h2><p class="fine">Exporte o save antes de continuar ou escolha um slot vazio para guardar uma cópia completa. Nenhum slot ocupado será sobrescrito.</p><button class="secondary" data-action="export">EXPORTAR SAVE ATUAL</button>${empty.length?empty.map(n=>`<button class="secondary restart112-button" data-restart-confirm112="${n}">Copiar para slot ${n} e recomeçar</button>`).join(''):'<p class="fine">Não há slots vazios. Você ainda pode exportar o save.</p>'}</section><div class="button-row"><button class="secondary" data-action="restartCancel112">Cancelar</button><button class="primary" data-restart-confirm112="0">Recomeçar sem cópia em outro slot</button></div></div></main>`);window.scrollTo?.(0,0);}
  function performRestart112(backup=0){
    const c=CHAPTERS_198.find(x=>x.id===restart112?.id);if(restart112?.slot!==slot||!restartable112(c))return false;
    if(backup&&!emptySlots112().includes(backup)){alert('O slot escolhido não está vazio. Nenhuma partida foi substituída.');restartView112();return false;}
    if(!confirm('Confirmar reinício? O progresso posterior será descartado neste slot.'+(backup?' Uma cópia será guardada no slot '+backup+'.':'')))return false;
    track198();const source=save,collection={...syncTrophies100(source),...trophyCollection100()};const restored=checkpointCopy112(source,c.start,slot,collection);if(!restored)return false;
    let copied=false;
    try{
      const raw=localStorage.getItem(SAVE_KEY+slot);
      if(backup&&raw&&!isPacked112(raw)&&raw.length>=40000){const packed=encodeSave112(decodeSave112(raw));if(packed.length<raw.length)localStorage.setItem(SAVE_KEY+slot,packed);}

      if(backup){if(localStorage.getItem(SAVE_KEY+backup)!==null)throw Error('Slot ocupado');const copy=C3_COPY(source);copy.slot=backup;copy.achievements100={...collection};copy.version=DATA.meta.version;copy.updated=Date.now();localStorage.setItem(SAVE_KEY+backup,encodeSave112(copy));copied=true;}
      localStorage.setItem(SAVE_KEY+slot,encodeSave112(restored));
    }catch(e){alert('Não foi possível gravar o reinício. A partida original permanece intacta.'+(copied?' A cópia foi salva no slot '+backup+'.':'')+' Verifique o espaço de armazenamento ou exporte o save.');restartView112();return false;}
    save=restored;restart112=null;clearTimelineUI112();game();window.scrollTo?.(0,0);return true;
  }
  function chapters198(){if(!save)enter();screen='chapters198';drawerOpen=false;const states={future:'EM DESENVOLVIMENTO',done:'CONCLUÍDO',new:'DISPONÍVEL',current:'EM ANDAMENTO',ready:'DISPONÍVEL',locked:'CONCLUA O ANTERIOR'};layout(`<main class="panel-view"><div class="panel"><div class="kicker">TEMPORADA I · ARQUIVO DE EPISÓDIOS</div><h1>Capítulos</h1><p class="fine">${CHAPTERS_198.filter(c=>c.id&&chapterAvailable198(c)).length}/10 capítulos publicados · Prólogo disponível</p><div class="chapter198-list">${CHAPTERS_198.map(c=>{if(c.id===7&&canPreview132())return `<div class="chapter112-entry ready"><button class="chapter198-card ready" data-action="preview132"><span class="chapter198-number">07</span><span class="chapter198-text"><small>PRÉVIA JOGÁVEL · SEM GRAVAÇÃO</small><b>O sexto nome</b></span><span>›</span></button></div>`;const state=chapterState198(c);const available=state==='current'||state==='new'||state==='ready'||state==='done';const title=c.id===0?'PRÓLOGO':'CAPÍTULO '+String(c.id).padStart(2,'0');return `<div class="chapter112-entry ${state}"><button class="chapter198-card ${state}" data-chapter198="${c.id}" ${available?'':'disabled'}><span class="chapter198-number">${c.id===0?'P':String(c.id).padStart(2,'0')}</span><span class="chapter198-text"><small>${state==='future'?states[state]:title+' · '+states[state]}</small><b>${safe(state==='future'?'Capítulo '+String(c.id).padStart(2,'0'):c.title)}</b></span><span>${available?'›':'🔒'}</span></button>${restartable112(c)?`<button class="secondary restart112-button" data-restart112="${c.id}">↺ Recomeçar ${c.id===0?'prólogo':'capítulo'}</button>`:save&&['current','done'].includes(state)?'<p class="fine restart112-note">Reinício indisponível: ponto inicial não registrado.</p>':''}</div>`;}).join('')}</div><p class="fine">Capítulos concluídos podem ser consultados. Recomeçar restaura o início do capítulo neste slot e descarta o progresso posterior, mediante confirmação. Conquistas permanecem. Revisitas a atos continuam disponíveis em slots vazios.</p><div class="button-row"><button class="secondary" data-action="slots">Partidas e slots</button><button class="primary" data-action="menu">Menu principal</button></div></div></main>`);}
  function openChapter198(id){const c=CHAPTERS_198.find(x=>x.id===id);if(!c||!chapterAvailable198(c))return;const state=chapterState198(c);if(state==='new'){resetDraft();creator();return;}if(state==='locked'||state==='future')return;if(state==='ready'&&id===1&&save.node==='end'){start190();return;}if(state==='ready'&&id===2&&save.node==='c1_end'){start199();return;}if(state==='ready'&&id===3&&save.node==='c2_end'){start100();return;}if(state==='ready'&&id===4&&save.node==='c3_end'){start110();return;}if(state==='ready'&&id===6&&save.node==='c5_end'){start130();return;}if(id===6&&state==='done'){end130();return;}if(state==='ready'&&id===5&&save.node==='c4_end'){start120();return;}if(id===5&&state==='done'){recapTab198='overview';end120();return;}if(id===4&&state==='done'){recapTab198='overview';end110();return;}if(id===3&&state==='done'){recapTab198='overview';end100();return;}if(id===2&&state==='done'){recapTab198='overview';end199();return;}if(id===1&&state==='done'){recapTab198='overview';chapterEnd190();return;}if(state==='current'){game();return;}if(state==='done'&&id===0){actsView();return;}}
  function track198(){const now=Date.now(),old=readingClock198;readingClock198=null;if(old&&old.state===save&&old.slot===slot&&isC6()&&save.node!=='c6_end'){state130().activeMs+=Math.max(0,Math.min(120000,now-old.at));return true;}if(old&&old.state===save&&old.slot===slot&&isC5()&&save.node!=='c5_end'){const dt=Math.max(0,Math.min(120000,now-old.at));state120().activeMs+=dt;return dt>0;}if(old&&old.state===save&&old.slot===slot&&isC4()&&save.node!=='c4_end'){const dt=Math.max(0,Math.min(120000,now-old.at));state110().activeMs+=dt;return dt>0;}if(old&&old.state===save&&old.slot===slot&&isC3()&&save.node!=='c3_end'){const dt=Math.max(0,Math.min(120000,now-old.at));state100().activeMs+=dt;return dt>0;}if(old&&old.state===save&&old.slot===slot&&isC2()&&save.node!=='c2_end'){const dt=Math.max(0,Math.min(120000,now-old.at));state199().activeMs=(state199().activeMs||0)+dt;return dt>0;}if(old&&old.state===save&&old.slot===slot&&save?.season190&&!save.season190.chapterComplete){const dt=Math.max(0,Math.min(120000,now-old.at));save.season190.activeMs198=(save.season190.activeMs198||0)+dt;return dt>0;}return false; }
  function beginClock198(){if(screen==='game'&&!drawerOpen&&((isC6()&&save.node!=='c6_end')||(isC1()&&save.node!=='c1_end'&&!save.season190?.chapterComplete)||(isC2()&&save.node!=='c2_end')||(isC3()&&save.node!=='c3_end')||(isC4()&&save.node!=='c4_end')||(isC5()&&save.node!=='c5_end'))&&!document.hidden)readingClock198={at:Date.now(),state:save,slot};}
  function start190(){if(save?.node!=='end')return;recordEnding();const initial=init190();initial.start198||={rank:save.perfil.ranking_campus,bonds:{...save.bonds},stats:{...initial.stats}};initial.activeMs198??=0;initial.fullClock198=true;save.flags['c1_end_'+(END_KEYS[save.prologueEnding[0]]||'pacto')]=true;save.lastUtterance=null;save.node='c1_morning';if(!save.visited.includes(save.node))save.visited.push(save.node);normalizeResources(save);save.recursos.vitalidade=Math.min(100,save.recursos.vitalidade+12);save.recursos.estresse=Math.max(0,save.recursos.estresse-12);if(save.flags.salvou_clara||save.flags.hesitou_arena)chain190('first','O primeiro gesto','Prólogo',arenaNarrative198());snapshotAct();store();game();}
  const TEAMS199={horizonte:['Horizonte','Clara Vance','Luka Lancelloti','Sofia Lindqvist'],vertice:['Vértice','Matteo Valença','Zoe Lee','Beatriz Rocha'],prisma:['Prisma','Valerie Cross','Maya Dunlap','Aisha Rahman'],impulso:['Impulso',"Otávio O'Connor",'Marcus Sterling','Enzo Pellegrini'],solaris:['Solaris','Dante Mercer','Rafael Costa','Amara Okafor','Larissa Mendes'],eclipse:['Eclipse','Kieran Thorne','Sienna Park','Mila Novak','Brenda Soares']};
  const SPECS199={hemocinese:['Hemomancia','Biopercepção','Restauração'],superforca:['Titã','Bastião','Precisão'],tecnopatia:['Nexus','Artífice','Oráculo'],telecinese:['Vetor','Maestro','Guardião'],troca_corpo:['Resistência','Agilidade','Adaptação'],eletrocinese:['Tempestade','Condutor','Circuito'],umbracinese:['Eclipse','Escultor','Umbra'],criocinese:['Glacial','Cristal','Arquiteto'],campos_forca:['Égide','Vetor','Geômetra'],duplicacao:['Legião','Elo','Reflexo'],ilusionismo:['Miragem','Sonhador','Cenógrafo']};
  function state199(){const st=init190();return st.c2||=( {free:0,turns:[],scores:{},complete:false,activeMs:0,rankDone:false,applied:[],start:{rank:save.perfil.ranking_campus,bonds:{...save.bonds},stats:{...st.stats}}} );}
  function start199(){if(save?.node!=='c1_end'||!chapterComplete198(CHAPTERS_198[1]))return;const st=init190(),q=state199();for(const row of st.ranking){const npc=ALL_CAST.find(c=>c.name===row.name);if(npc&&!row.isPlayer)row.castId=npc.id;}if(!q.c1Final){const {c2,...base}=st;q.c1Final=JSON.parse(JSON.stringify({perfil:save.perfil,bonds:save.bonds,flags:save.flags,visited:save.visited,history:save.history,season190:base,checkpoints:save.checkpoints?.c1_morning?{c1_morning:save.checkpoints.c1_morning}:undefined}));}save.node='c2_start';if(!save.visited.includes(save.node))save.visited.push(save.node);save.lastUtterance=null;normalizeResources(save);save.recursos.vitalidade=Math.min(100,save.recursos.vitalidade+12);save.recursos.estresse=Math.max(0,save.recursos.estresse-12);snapshotAct();store();game();}
  function teams199(){const q=state199();if(q.teams)return q.teams;const key=save.flags.c2_team||'horizonte',used=new Set(Object.values(TEAMS199).flatMap(x=>x.slice(1)));const pool=init190().ranking.filter(r=>!r.missing&&!r.isPlayer&&!used.has(r.name));let i=0;q.teams=Object.entries(TEAMS199).map(([id,a])=>({id,name:a[0],members:[...a.slice(1),...(a.length===4?[id===key?save.perfil.nome:pool[i++]?.name||'Estudante convidado']:[])]}));return q.teams;}
  function chain199(id,title,text){chain190(id,title,'II',text);}
  function apply199(c,to,repeated,changes){const st=init190(),q=state199(),n=SCENES[to];if(repeated)return;for(const [k,d] of Object.entries(c?.stats190||{})){if(!(k in st.stats))continue;const from=st.stats[k];st.stats[k]=k==='xp'?Math.max(0,from+d):clampSocial(from+d);if(from!==st.stats[k])changes.push({name:S190_NAMES[k],from,to:st.stats[k],type:'attribute'});}if(c?.c2_free)q.free++;if(c?.c2_spec&&st.pe>0&&!q.specialization){q.specialization=c.c2_spec;st.pe--;save.flags.c2_specialization=c.c2_spec;}
    for(const id of n?.meet190||[])if(!st.known.includes(id))st.known.push(id);for(const fact of n?.knowledge190||[])if(!st.knowledge.some(x=>x.fact===fact))st.knowledge.push({fact,source:to,people:['player',...(n.people||[])],kind:'relato'});
    if(c?.c2_interest){const id=c.c2_interest,a=socialFor(id),open=a.trust>=32&&a.respect>=30&&(save.bonds[id]||28)>=30;save.flags['c2_interest_'+id]=true;save.flags['c2_recip_'+id]=open?'aberto':'neutro';st.relationships[id]={interest:true,response:open?'aberto':'neutro'};}
    if(c?.c2_evolve){q.hart=true;if(st.level<2&&st.stats.xp>=100&&st.stats.dominio>=20){st.level=2;st.pe=(st.pe||0)+1;save.flags.c2_levelup=true;changes.push({name:'Nível II — Controle',from:1,to:2,type:'level'});chain199('mutation','A primeira manifestação','Você concluiu a avaliação de Hart e conquistou o Nível II — Controle.');}}
    if(c?.c2_score){const a=st.stats,r=save.recursos,style=c.c2_score.style;const context=style==='advanced'?92:style==='team'?86:style==='safe'?68:76;const condition=(r.vitalidade+100-r.estresse)/2;const members=teams199().find(t=>t.id===save.flags.c2_team)?.members||[];const peers=ALL_CAST.filter(x=>members.includes(x.name));const trust=peers.length?peers.reduce((x,y)=>x+socialFor(y.id).trust,0)/peers.length:35;const coop=(a.cooperacao+trust)/2;const stage=c.c2_score.stage;const domain=Math.min(100,35+a.dominio*2.1);const teamwork=Math.min(100,20+coop*1.45);const prep=Math.min(100,25+a.academico);const varied=stage==='final'&&q.turns.at(-1)?.style===style?-4:0;const fit=stage==='collective'&&style==='team'?100:context;const raw=Math.round(.30*domain+.25*fit+.20*teamwork+.15*prep+.10*condition+varied);const v=Math.max(0,Math.min(100,raw));if(c.c2_score.stage==='final'){q.turns.push({name:c.label,score:v,style});rivalRound205(q.turns.length);q.scores.final=Math.round(q.turns.reduce((x,y)=>x+y.score,0)/q.turns.length);}else q.scores[c.c2_score.stage]=v;}
    if(to.startsWith('c2_talent_')){const t=save.flags.c2_talent;chain199('talent','Uma oportunidade de ouro',({tecnologia:'Você pediu para conhecer as oportunidades de pesquisa e tecnologia da Vought.',studios:'Você pediu informações sobre os projetos criativos da Vought Studios.',independente:'Você optou por buscar projetos independentes.',adiado:'Você preferiu adiar a decisão sobre oportunidades comerciais.'})[t]||'Você conversou com os representantes do programa de talentos.');}
    if(to.startsWith('c2_attention_'))chain199('investigation','Perguntas sem resposta',({formal:'Você pediu esclarecimentos pelos canais acadêmicos após Audrey perguntar sobre as consultas.',grupo:'Você conversou com os amigos depois que Audrey mencionou as consultas aos registros.',pausa:'Você decidiu adiar as perguntas após a conversa com Audrey.'})[save.flags.c2_attention]);
    if(to==='c2_hart'&&save.flags.c2_maya_ethics)chain199('maya_limits','O limite de uma escolha',({autonomia:'Você defendeu a autonomia durante a discussão sobre a mutação de Maya.',pergunta:'Você questionou os critérios da universidade para distinguir ajuda de interferência.',observou:'Você ouviu Caldwell e Sloane discutirem a responsabilidade de ajudar outras pessoas.'})[save.flags.c2_maya_ethics]);
    if(to==='c2_rescue_decision'&&save.flags.c2_rescued_beatriz)chain199('victory','O peso da vitória','Você ajudou Dante e Matteo a proteger Beatriz após a falha do equipamento da Vought.');
    if(to.startsWith('c2_incident_'))chain199('victory','O peso da vitória',({apoio:'Você apoiou a interrupção da competição para preservar o bem-estar de Beatriz.',revisão:'Você pediu que os avaliadores revisassem a nota de Beatriz.',aguardou:'Você aguardou a decisão de Brinker após o incidente com Beatriz.'})[save.flags.c2_incident]);
    if(to.startsWith('c2_nicolas_'))chain199('secret','O peso de um segredo',({grupo:'Você compartilhou com os amigos o registro do convite oferecido a Nicolas.',reservado:'Você preferiu guardar o registro para uma conversa reservada.',cautela:'Você pediu ao grupo que não tirasse conclusões sobre o convite de Nicolas.'})[save.flags.c2_secret]);
    if(c?.c2_finish){finish199();if(save.flags.c2_team==='horizonte'&&st.chains.first)chain199('first','O primeiro gesto','Você integrou a equipe Horizonte ao lado de Clara, Luka e Sofia durante a Ascensão.');}if(to==='c2_end')q.complete=true;
  }
  function finish199(){const st=init190(),q=state199();if(q.rankDone)return;for(let r=1;r<=q.turns.length;r++)rivalRound205(r);const key=save.flags.c2_team||'horizonte';const scores=q.scores;const prior=st.ranking;const byName=new Map(prior.map(r=>[r.name,r]));q.results=teams199().map((t,i)=>{const vals=t.members.map(n=>{if(t.id===key&&n===save.perfil.nome)return scores.individual||65;const rank=byName.get(n)?.pos||55;return Math.max(50,Math.min(94,86-rank*.32+((rank*13+i)%7)-3));});const individual=vals.reduce((a,b)=>a+b,0)/4;const collective=t.id===key?scores.collective||65:Math.round(individual+((i*7)%9)-4);const final=t.id===key?scores.final||65:Math.round(individual+((i*11)%11)-5);return {...t,individual:Math.round(individual*10)/10,collective,final,total:Math.round((individual*.3+collective*.35+final*.35)*10)/10};}).sort((a,b)=>b.total-a.total||b.collective-a.collective||a.id.localeCompare(b.id));q.placement=q.results.findIndex(t=>t.id===key)+1;const a=st.stats; a.academico=clampSocial(a.academico+Math.round((scores.individual||65)/20));a.popularidade=clampSocial(a.popularidade+(7-q.placement));a.midia=clampSocial(a.midia+2);a.xp+=18;st.grades.hart2=Math.round((scores.individual||65))/10;if(q.hart&&st.level<2&&a.xp>=100&&a.dominio>=20){st.level=2;st.pe++;save.flags.c2_levelup=true;chain199('mutation','A primeira manifestação','Você alcançou o Nível II após a avaliação da segunda semana.');}const score=x=>.25*x.dominio+.20*x.popularidade+.20*x.publica+.15*x.comercial+.10*x.academico+.10*x.midia;const diff=score(a)-score(q.start.stats);const reserved=prior.find(r=>r.missing);const npcTeam=new Map(q.results.flatMap((t,i)=>t.members.map(n=>[n,i])));const sorted=prior.filter(r=>!r.missing).map(r=>({...r,oldPos:r.pos,score:100-r.pos+(r.isPlayer?diff*1.5+3-q.placement:(npcTeam.has(r.name)?(2.5-npcTeam.get(r.name))*.9:((r.pos*19)%7-3)*.45))})).sort((a,b)=>b.score-a.score||a.oldPos-b.oldPos);st.ranking=[];for(let pos=1;pos<=100;pos++){if(pos===6&&reserved){st.ranking.push({...reserved,pos,delta:0});continue;}const row=sorted.shift();if(row)st.ranking.push({...row,pos,delta:row.oldPos-pos,tag:getRankTier(pos)});}const player=st.ranking.find(r=>r.isPlayer);if(player){save.perfil.ranking_campus=player.pos;save.lastRankDelta=player.delta;if(player.delta)rankFlash={from:player.oldPos,to:player.pos,diff:player.delta};}save.flags.c2_invited=(scores.individual||0)>=75||a.dominio>=25;q.rankDone=true;}
  function rivalRound205(round){const q=state199(),key=save.flags.c2_team||'horizonte';q.roundBoards206||={};if(q.roundBoards206[round])return q.roundBoards206[round];if(q.rankDone&&q.results){const delta=[-3,2,-1,4,-2][round-1]||0;return q.roundBoards206[round]=q.results.filter(t=>t.id!==key).map(t=>({id:t.id,name:t.name,score:t.final+delta}));}const prior=new Map(init190().ranking.map(r=>[r.name,r]));const delta=[-3,2,-1,4,-2][round-1]||0;return q.roundBoards206[round]=teams199().map((t,i)=>{const avg=t.members.reduce((sum,name)=>{const rank=prior.get(name)?.pos||55;return sum+Math.max(50,Math.min(94,86-rank*.32+((rank*13+i)%7)-3));},0)/4;return {id:t.id,name:t.name,score:Math.round(avg+((i*11)%11)-5)+delta};}).filter(t=>t.id!==key);}
  function roundBoard205(n){const q=state199(),turn=q.turns[n.round205-1];if(!turn)return '';return `<details class="round205-board"><summary>Notas da rodada ${n.round205} · sua equipe ${turn.score}/100</summary>${rivalRound205(n.round205).map(t=>`<div><span>${safe(t.name)}</span><b>${t.score}/100</b></div>`).join('')}</details>`;}
  function arena199(n){const q=state199(),st=init190();if(n.id==='c2_free')return `<div class="explore-status">Atividades disponíveis: ${Math.max(0,3-q.free)} / 3</div>`;if(!n.arena199)return '';if(n.arena199==='results')return result199();const team=TEAMS199[save.flags.c2_team]?.[0]||'Equipe';return `<div class="arena199-panel"><div class="kicker">DESAFIO DE ASCENSÃO</div><div class="arena199-head"><b>${safe(team)}</b><strong>${n.arena199==='final'?`${q.turns.length}/5 rodadas` : n.arena199==='individual'?'Etapa I':'Etapa II'}</strong></div><div class="arena199-meters"><span>Domínio ${st.stats.dominio}%</span><span>Cooperação ${st.stats.cooperacao}%</span><span>Nível ${st.level}</span></div>${q.turns.length?`<p class="fine">Última rodada: ${q.turns.at(-1).score}/100 · média ${q.scores.final}/100</p>`:''}<button class="secondary" data-action="competition199">Minha equipe e notas</button></div>`;}
  function result199(view=state199()){const q=view;return q.results?.length?`<div class="arena199-panel"><h2>Classificação da Ascensão</h2>${q.results.map((t,i)=>`<div class="s190-entry"><b>${i+1}º · ${safe(t.name)}${t.id===(q.team||save.flags.c2_team)?' · Sua equipe':''}</b><small>${t.total.toFixed(1).replace('.',',')}/100 · Individual ${t.individual} · Coletivo ${t.collective} · Final ${t.final}</small></div>`).join('')}<p class="fine">Sua nota individual: ${q.scores.individual===undefined?'Não registrada':q.scores.individual+'/100'}</p>${view.roundBoards?Object.entries(view.roundBoards).map(([r,rows])=>`<details class="round205-board"><summary>Rodada ${safe(r)} · sua equipe ${view.turns?.[Number(r)-1]?.score??'—'}/100</summary>${rows.map(t=>`<div><span>${safe(t.name)}</span><b>${t.score}/100</b></div>`).join('')}</details>`).join(''):''}</div>`:'<p class="fine">Resultados ainda não publicados.</p>';}
  function competition199(){if(!isC2()){game();return;}const q=state199();const key=save.flags.c2_team;const team=key?teams199().find(t=>t.id===key):null;newPanel('competition199','Desafio de Ascensão',`<div class="season-intro"><span>SEMANA 2</span><h2>${safe(team?.name||'Inscrições')}</h2>${team?team.members.map(n=>`<p>${safe(n)}</p>`).join(''):'<p>Escolha a equipe durante as inscrições.</p>'}</div>${[['individual','Domínio individual'],['collective','Desafio coletivo'],['final','Confronto simulado']].map(([id,label])=>`<div class="s190-entry"><b>${label}</b><small>${q.scores[id]===undefined?'Pendente':q.scores[id]+'/100'}</small></div>`).join('')}${result199()}`);}
  const SKILL_INFO200 = {"hemocinese": [["Ofensivo", "Manifestação carmesim de impacto nos exercícios fictícios."], ["Controle", "Projeções carmesins alongadas e flexíveis."], ["Sensorial", "Percepção sobrenatural de assinaturas biológicas."], ["Suporte", "Capacidade regenerativa fictícia de estabilização."], ["Especialização", "Expressão máxima da mutação conforme a trajetória."]], "superforca": [["Ofensivo", "Ampliação sobrenatural da força física."], ["Controle", "Regulação da intensidade da força em demonstrações."], ["Defensivo", "Resistência sobre-humana a impactos simulados."], ["Suporte", "Adaptação fictícia do corpo a manifestações exigentes."], ["Especialização", "Integra força, precisão e estabilidade em uma manifestação avançada."]], "tecnopatia": [["Sensorial", "Percebe interfaces digitais fictícias próximas."], ["Controle", "Interage com interfaces e dispositivos da simulação."], ["Suporte", "Coordena elementos tecnológicos em ambientes fictícios."], ["Sensorial", "Distingue sinais tecnológicos sobrenaturais mais complexos."], ["Especialização", "Conecta manifestações digitais em uma rede fictícia avançada."]], "telecinese": [["Controle", "Sustenta objetos cenográficos à distância."], ["Controle", "Aprimora precisão e estabilidade espacial."], ["Controle", "Coordena vários objetos simulados ao mesmo tempo."], ["Defensivo", "Cria uma região de estabilidade telecinética fictícia."], ["Especialização", "Amplia a atuação espacial da mutação."]], "troca_corpo": [["Adaptação", "Alterna entre as formas ágil e resistente."], ["Controle", "Torna as transições entre as duas formas mais estáveis."], ["Suporte", "Adapta características das formas à situação fictícia."], ["Adaptação", "Integra capacidades das formas com maior fluidez."], ["Especialização", "Amplia o domínio das duas formas sem mudar de identidade."]], "eletrocinese": [["Ofensivo", "Manifestação energética luminosa em simulação."], ["Controle", "Regula intensidade e estabilidade da energia fictícia."], ["Controle", "Forma projeções energéticas mais elaboradas."], ["Sensorial", "Percebe manifestações energéticas sobrenaturais."], ["Especialização", "Expressão energética avançada conforme a trajetória."]], "umbracinese": [["Controle", "Projeta formas de sombra sobrenaturais."], ["Controle", "Mantém projeções estáveis por mais tempo."], ["Controle", "Cria formas umbrais mais complexas."], ["Suporte", "Desenvolve manifestações umbrais independentes da luz local, na ficção."], ["Especialização", "Amplia o repertório de formas e projeções."]], "criocinese": [["Controle", "Cria cristais fictícios em ambiente supervisionado."], ["Controle", "Aprimora a estabilidade térmica sobrenatural."], ["Defensivo", "Cria estruturas cristalinas simuladas."], ["Suporte", "Adapta a manifestação a diferentes cenários fictícios."], ["Especialização", "Integra formas cristalinas e controle térmico avançado."]], "campos_forca": [["Defensivo", "Produz uma barreira sobrenatural básica."], ["Defensivo", "Direciona a proteção em um cenário fictício."], ["Suporte", "Sustenta várias estruturas de campo."], ["Defensivo", "Adapta a geometria dos campos à simulação."], ["Suporte", "Expande a proteção fictícia para o grupo."]], "duplicacao": [["Suporte", "Manifesta uma cópia sobrenatural temporária."], ["Controle", "Coordena a própria atenção com a cópia."], ["Suporte", "Manifesta múltiplas cópias fictícias."], ["Controle", "Amplia a independência temporária das duplicatas."], ["Especialização", "Integra experiências das cópias à consciência original."]], "ilusionismo": [["Controle", "Cria uma miragem visual sobrenatural."], ["Controle", "Aumenta a nitidez e os detalhes da projeção."], ["Sensorial", "Amplia a projeção fictícia a múltiplas sensações."], ["Controle", "Compõe cenários ilusórios mais complexos."], ["Especialização", "Amplia a coerência e o alcance perceptivo das ilusões fictícias."]]};

  function mutation199(){const st=init190(),a=st.stats,p=save.perfil.poder_id,pod=PODERES.find(x=>x.id===p),skills=POWER_SKILLS[p]||[],descs=SKILL_INFO200[p]||[],q=st.c2;const level=st.level||1;const stages=['Manifestação','Controle','Expansão','Despertar','Potencial máximo'];newPanel('mutation190','Minha mutação',`<div class="mutation200-summary"><div class="kicker">NÍVEL ${['I','II','III','IV','V'][level-1]} · ${stages[level-1]}</div><h2>${safe(pod?.nome||p)}</h2><div class="mutation200-metrics"><span><b>${a.xp}</b> XP acumulado</span><span><b>${a.dominio}%</b> Domínio</span><span><b>${st.pe||0}</b> PE</span></div><div class="meter" role="progressbar" aria-label="Progresso de experiência" aria-valuenow="${Math.min(100,Math.round(100*a.xp/(level<2?100:250)))}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.min(100,Math.round(100*a.xp/(level<2?100:250)))}%"></i></div><p class="fine">${level<2?'Nível II: 100 XP, domínio 20% e avaliação de Hart.':level===2?'Nível III: 250 XP, domínio 45% e avaliação de Hart no Capítulo V.':'Nível III conquistado. Níveis IV e V dependem de capítulos futuros.'}</p></div><div class="mutation200-list">${skills.map((k,i)=>`<article class="mutation200-skill ${i<level?'unlocked':'locked'}"><div class="mutation200-head"><b>${i<level?'✓':'🔒'} ${safe(k)}</b><small>NÍVEL ${i+1}</small></div><div class="mutation200-type">${safe(descs[i]?.[0]||'Especialização')} · ${i<level?'DISPONÍVEL':'BLOQUEADO'}</div><p>${safe(descs[i]?.[1]||'')}</p></article>`).join('')}</div><h2>Direções de especialização</h2><p>${safe((SPECS199[p]||[]).join(' · '))}</p><p class="fine">${q?.specialization?'Direção escolhida: '+safe(q.specialization)+'.':save.flags.c1_specialization?'Direção inicial: '+safe(save.flags.c1_specialization)+'.':'Você poderá escolher uma direção na avaliação de Hart.'}</p>`);}

  function academic199(){const st=init190(),q=state199();newPanel('academic190','Portal acadêmico',`<div class="season-intro"><span>SEMANA 2</span><h2>Agenda de Godolkin</h2><p>Desempenho ${st.stats.academico}%</p></div><div class="s190-entry"><b>Segunda</b><small>Inscrições · Psicologia</small></div><div class="s190-entry"><b>Terça</b><small>Avaliações de Hart · Biblioteca</small></div><div class="s190-entry"><b>Quarta e quinta</b><small>Entrevistas · Clubes (${q.free}/3)</small></div><div class="s190-entry"><b>Sexta</b><small>Desafio de Ascensão</small></div><button class="secondary" data-action="competition199">Portal da competição</button><h2>Compromissos</h2><p>${save.flags.c1_promise?'Curta de Otávio · Semana 4 · Pendente':'Nenhum compromisso anterior registrado.'}</p>`);}
  function snapshot206(legacy=false){const q=save?.season190?.c2,st=save?.season190;if(!q||!st||q.final206||!(q.complete||save.node==='c2_end'||save.visited?.includes('c2_end')))return false;
    for(let r=1;r<=(q.turns||[]).length;r++)rivalRound205(r);
    q.final206=JSON.parse(JSON.stringify({legacy,rank:save.perfil.ranking_campus,ranking:st.ranking,bonds:save.bonds,social:save.social,romance:save.romance,resources:save.recursos,level:st.level,pe:st.pe,stats:st.stats,grades:st.grades,activeMs:q.activeMs||0,free:q.free||0,flags:save.flags,visited:save.visited,decisions:(save.history||[]).filter(h=>h.from?.startsWith('c2_')&&h.importantDecision),team:save.flags.c2_team,placement:q.placement,results:q.results||[],scores:q.scores||{},turns:q.turns||[],roundBoards:q.roundBoards206||{},specialization:q.specialization||null,commitments:!!save.flags.c1_promise}));return true;
  }
  function end199(){const st=init190(),q=state199();if(snapshot206(true))store();const final=q.final206||{rank:save.perfil.ranking_campus,stats:st.stats,level:st.level,bonds:save.bonds,flags:save.flags,free:q.free,activeMs:q.activeMs,decisions:[],team:save.flags.c2_team,placement:q.placement};screen='end199';drawerOpen=false;let body='';if(recapTab198==='overview')body=`<div class="s190-grid">${[['Ranking inicial','#'+q.start.rank],['Ranking final','#'+final.rank],['Equipe',safe(TEAMS199[final.team]?.[0]||'Não registrada')],['Classificação',final.placement?final.placement+'º lugar':'Não registrada'],['Mutação','Nível '+final.level],['XP',final.stats.xp],['Domínio',final.stats.dominio+'%'],['Desempenho acadêmico',final.stats.academico+'%'],['Tempo ativo',final.activeMs?Math.max(1,Math.round(final.activeMs/60000))+' min':'Não medido']].map(([k,v])=>`<div class="s190-stat"><small>${k}</small><b>${v}</b></div>`).join('')}</div>${final.legacy?'<p class="fine">Retrospectiva recuperada de um save anterior: atributos disponíveis no momento da migração.</p>':''}<div class="s190-entry"><b>Acontecimentos importantes</b>${[['c2_results','Você participou do Desafio de Ascensão.'],['c2_rescue_decision','Você participou do resgate de Beatriz.'],['c2_echo_close','Você conversou com os seis colegas após a competição.'],['c2_nicolas','Você conheceu o registro do convite de Nicolas.']].filter(([id])=>final.visited?.includes(id)).map(([id,t])=>`<p>${safe(t)}</p>`).join('')}${final.flags.c2_levelup?'<p>Você conquistou o Nível II — Controle.</p>':''}</div>${result199(final)}`;else if(recapTab198==='bonds')body=ALL_CAST.filter(c=>final.bonds[c.id]!==undefined).map(c=>{const d=final.bonds[c.id]-(q.start.bonds[c.id]??28);return `<div class="s190-entry"><b>${safe(c.name)}</b><small>${d>=0?'+':''}${d} afinidade</small></div>`}).join('');else if(recapTab198==='activities')body=`<p>${final.free}/3 atividades.</p>${ALL_CAST.filter(c=>final.flags['c2_story_'+c.id]).map(c=>`<div class="s190-entry">✓ ${safe(c.name)}</div>`).join('')}<p>${final.flags.c1_promise?'Curta de Otávio · Semana 4 · Pendente':''}</p>`;else body=(final.decisions||[]).map(h=>`<div class="s190-entry"><b>${safe(h.importantDecision.title)}</b><small>${safe(h.label)}</small></div>`).join('');layout(`<main class="panel-view"><div class="panel"><div class="kicker">CAPÍTULO II · CONCLUÍDO</div><h1>O preço de subir</h1><div class="recap198-tabs">${[['overview','Resumo'],['bonds','Vínculos'],['activities','Atividades'],['choices','Decisões']].map(([id,l])=>`<button class="${recapTab198===id?'primary':'secondary'}" data-recap198="${id}">${l}</button>`).join('')}</div>${body}<div class="chapter198-next"><small>A SEGUIR</small><h2>Capítulo III — Fora dos holofotes</h2>${save.node==='c2_end'?'<button class="primary" data-action="start100">INICIAR CAPÍTULO III ›</button>':'<button class="secondary" data-action="resume">Retomar partida atual</button>'}</div><div class="button-row"><button class="primary" data-action="export">Exportar save</button><button class="secondary" data-action="chains190">Reação em Cadeia</button><button class="secondary" data-action="chapters198">Capítulos</button><button class="secondary" data-action="menu">Menu principal</button></div></div></main>`);}

  function arenaNarrative198(){const f=save.flags||{};return f.salvou_clara?(f.usou_poder_arena?'Você usou sua mutação para ajudar Clara durante o incidente na arena.':'Você ajudou Clara quando a avaliação saiu do previsto.'):f.hesitou_arena?'Você recuou e deixou a equipe de instrutores conduzir o incidente na arena.':'Você presenciou o incidente durante a avaliação na arena.';}
  function talentNarrative198(){return ({aceitou:'Você aceitou receber propostas do programa de talentos, sem assinar um contrato.',informacoes:'Você pediu para conhecer as condições do programa de talentos antes de decidir.',independente:'Você preferiu buscar projetos independentes em vez de ingressar no programa de talentos.'})[save.flags.c1_talent]||'Você conversou com Matteo e Zoe sobre as oportunidades do programa de talentos.';}
  function mutationNarrative198(){const spec=save.flags.c1_specialization;return spec==='Equilibrado'?'Você pediu orientação a Hart e optou por uma avaliação mais leve.':spec?'Durante a avaliação de Hart, você decidiu explorar '+spec.toLocaleLowerCase('pt-BR')+'.':'Você participou da primeira avaliação individual com Hart.';}
  function chainText198(id,u){const ch=u.chapter;const f=save.flags||{};if(id==='first'&&ch==='Prólogo')return arenaNarrative198();if(id==='first'&&['I','Capítulo I'].includes(ch))return 'Você voltou a almoçar com Clara, Luka, Maya e Otávio na primeira semana de aulas.';if(id==='talent'&&ch==='I'&&f.c1_talent)return talentNarrative198();if(id==='mutation'&&ch==='I'&&f.c1_power_eval)return mutationNarrative198();if(id==='promise'&&ch==='I'&&f.c1_promise)return 'Você confirmou a Otávio que pretende comparecer à apresentação de seu curta na quarta semana.';return u.text;}
  function legacyText198(id,i,def,f){const choose=(pairs)=>pairs.find(([k])=>f[k])?.[1];const lines={origem_cicatriz:[[['infancia_escondeu','Você decidiu guardar a descoberta da sua mutação por enquanto.'],['infancia_maestria','Você contou à família sobre a manifestação do poder e procurou ajuda.'],['infancia_impos','Você decidiu não esconder a descoberta.'],['infancia_descontrole','Você teve dificuldade de controlar a primeira manifestação.']],[['adolescencia_treino','Na adolescência, você buscou orientação especializada.'],['adolescencia_investiga','Você fez perguntas sobre a origem da sua mutação.'],['adolescencia_investigou','Você procurou compreender a origem da mutação.'],['adolescencia_cautela','Você preferiu agir com cautela durante a adolescência.']],[['motivacao_ambicao','Você declarou sua ambição ao conversar sobre o futuro em Godolkin.'],['motivacao_verdade','Você manifestou interesse pela verdade.'],['motivacao_controle','Você priorizou aprender a controlar sua mutação.'],['motivacao_negociador','Você buscou negociar as condições da sua entrada.']]],olhar_reitoria:[[['t2_dir_ambicioso','Você demonstrou ambição durante a conversa com Caldwell.'],['t2_dir_controle','Você falou a Caldwell sobre seu interesse em controlar sua mutação.'],['t2_dir_questionou','Você questionou Caldwell durante a reunião.'],['t2_dir_diplomatico','Você manteve uma postura diplomática diante de Caldwell.']],[['t4_contou_tudo','Você contou aos colegas o que ouviu na reitoria.'],['t4_resumiu','Você compartilhou apenas um resumo da conversa na reitoria.'],['t4_brincou','Você preferiu tratar o assunto da reitoria com humor.']]],noite_torre_norte:[[['f2_matteo_honesto','Você respondeu com sinceridade a Matteo na Torre Norte.'],['f2_matteo_misterio','Você manteve parte de suas intenções em segredo durante a conversa com Matteo.'],['f2_matteo_desafiou','Você confrontou as opiniões de Matteo na Torre Norte.']],[['f5_usou_poder','Você decidiu manifestar seu poder durante o tumulto da festa.'],['f5_discreto','Você preferiu permanecer discreto durante o tumulto da festa.']],[['pacto_investigacao','Você concordou em investigar o F-01 com os colegas.'],['pacto_duplo','Você optou por manter contato com os dois grupos.'],['pacto_silencio','Você decidiu priorizar a cautela diante do mistério.']]]};if(id==='primeiros_coracoes'){const prefix=i===0?'t5_flerte_':'f6_flerte_';const names=CAST.filter(c=>f[prefix+c.id]).map(c=>c.name.split(' ')[0]);if(names.length)return 'Você sinalizou interesse por '+names.join(' e ')+(i===0?' durante o almoço.':' na Torre Norte.');}return choose(lines[id]?.[i]||[])||def.description;}
  function chain190(id,title,chapter,text){const st=save.season190;const c=st.chains[id]||={title,updates:[],status:'open'};if(c.updates.some(u=>u.chapter===chapter&&(u.text===text||chainText198(id,u)===text)))return;const fresh=!c.updates.length;c.updates.push({chapter,text});chainFlash={title,isNew:fresh};}
  function ranking190(){const st=save.season190;if(st.rankDone)return;const old=st.ranking;const a=st.stats;const score=.25*a.dominio+.20*a.popularidade+.20*a.publica+.15*a.comercial+.10*a.academico+.10*a.midia;
    // NPCs receive deterministic week-one changes; player score is anchored to the previous placement.
    const baseScore=st.baseScore??score;
    const reserved=old.find(r=>r.missing);const ordered=old.filter(r=>!r.missing).map(r=>({...r,oldPos:r.pos,score:r.isPlayer?100-r.pos+(score-baseScore)*1.5:100-r.pos+((r.pos*17)%9-4)*.8})).sort((a,b)=>b.score-a.score||a.oldPos-b.oldPos);const out=[];for(let pos=1;pos<=100;pos++){if(pos===6&&reserved){out.push({...reserved,pos,delta:reserved.pos-pos});continue;}const row=ordered.shift();if(!row)break;out.push({...row,pos,delta:row.oldPos-pos,tag:getRankTier(pos)});}st.ranking=out;const player=out.find(r=>r.isPlayer);if(player){save.perfil.ranking_campus=player.pos;save.lastRankDelta=player.delta;if(player.delta)rankFlash={from:player.oldPos,to:player.pos,diff:player.delta};}st.rankDone=true;}
  function apply190(choice,to,repeated,changes){if(isC6()){apply130(choice,to,repeated,changes);return;}if(isC5()){apply120(choice,to,repeated,changes);return;}if(isC4()){apply110(choice,to,repeated,changes);return;}if(isC3()){apply100(choice,to,repeated,changes);return;}if(isC2()){apply199(choice,to,repeated,changes);return;}if(!isC1())return;const st=init190(),n=SCENES[to];if(!repeated){for(const [k,delta] of Object.entries(choice?.stats190||{})){if(!(k in st.stats))continue;const old=st.stats[k];st.stats[k]=k==='xp'?Math.max(0,old+delta):clampSocial(old+delta);if(old!==st.stats[k])changes.push({name:S190_NAMES[k],from:old,to:st.stats[k],type:'attribute'});}if(choice?.free190)st.free[choice.free190]++;if(choice?.interest190){const id=choice.interest190;const q=socialFor(id);const open=q.trust>=32&&q.respect>=30&&((save.bonds[id]||28)>=30);save.flags['c1_recip_'+id]=open?'aberto':'neutro';st.relationships[id]={interest:true,response:open?'aberto':'neutro'};}if(choice?.rank190)ranking190();}
    if(to==='c1_free_tue'||to==='c1_free_fri'){save.flags.c1_period_tue=to.endsWith('tue');save.flags.c1_period_fri=to.endsWith('fri');}
    for(const id of n?.meet190||[])if(!st.known.includes(id))st.known.push(id);
    for(const fact of n?.knowledge190||[])if(!st.knowledge.some(k=>k.fact===fact))st.knowledge.push({fact,source:to,people:['player',...(n.people||[])],kind:'relato'});
    st.grades||={};if(to==='c1_team_result')st.grades.hart=Math.min(10,6+(choice?.stats190?.academico||0)*.6+(st.stats.dominio/100));if(to.startsWith('c1_reed_'))st.grades.reed=Math.min(10,6+(choice?.stats190?.academico||0)*.8);if(to.startsWith('c1_sloane_'))st.grades.sloane=8;if(to.startsWith('c1_media_'))st.grades.blake=Math.min(10,7+(choice?.stats190?.midia||0)*.5);if(to==='c1_hart')st.notes.hart='Aula iniciada';if(to==='c1_team_result')st.notes.hart='Avaliação concluída';if(to.startsWith('c1_reed_'))st.notes.reed='Atividade concluída';if(to.startsWith('c1_sloane_'))st.notes.sloane='Participação registrada';if(to.startsWith('c1_media_'))st.notes.blake='Declaração registrada';
    if(save.flags.c1_talent)chain190('talent','Uma oportunidade de ouro','I',talentNarrative198());if(save.flags.c1_power_eval)chain190('mutation','A primeira manifestação','I',mutationNarrative198());if(save.flags.c1_promise)chain190('promise','Uma promessa antiga','I','Você confirmou a Otávio que pretende comparecer à apresentação de seu curta na quarta semana.');if(to==='c1_lunch_friends'&&st.chains.first)chain190('first','O primeiro gesto','I','Você voltou a almoçar com Clara, Luka, Maya e Otávio na primeira semana de aulas.');if(to==='c1_end')st.chapterComplete=true;if(to==='c1_friday'&&!st.weekRecovery){st.weekRecovery=true;save.recursos.vitalidade=Math.min(100,save.recursos.vitalidade+10);save.recursos.estresse=Math.max(0,save.recursos.estresse-8);}if(to==='c1_elite'&&!st.peerWeek){st.peerWeek=true;save.peerChanges||={};save.peerChanges['matteo:dante']=1;save.peerChanges['zoe:matteo']=1;}
  }
  function seasonPanel190(){if(!inSeason()){game();return;}const st=init190();newPanel('profile190','Perfil e atributos',`<div class="season-intro"><span>${isC6()?'CAPÍTULO VI':isC5()?'CAPÍTULO V':isC4()?'CAPÍTULO IV':isC3()?'CAPÍTULO III':isC2()?'CAPÍTULO II':'CAPÍTULO I'} · ALUNO</span><strong>#${save.perfil.ranking_campus}</strong><p>${safe(save.perfil.nome)}</p></div><div class="s190-grid">${Object.entries(st.stats).filter(([k])=>k!=='xp').map(([k,v])=>`<div class="s190-stat"><small>${safe(S190_NAMES[k])}</small><b>${v}%</b><div class="meter"><i style="width:${v}%"></i></div></div>`).join('')}</div><h2>Atributos de matrícula</h2><div class="s190-grid">${ATRIBUTOS_INFO.map(a=>`<div class="s190-stat"><small>${safe(a.nome)}</small><b>${save.atributos?.[a.id]||1}/4</b></div>`).join('')}</div>${(isC4()||isC5())?c4AttributeHtml():''}<div class="button-row"><button data-action="dossier" class="secondary">Ficha de matrícula</button><button data-action="mutation190" class="secondary">Mutação</button></div>`);}
  function mutation190(){if(!inSeason()){game();return;}mutation199();}
  function academic190(){if(isC6()){academic130();return;}if(isC5()){academic120();return;}if(isC4()){academic110();return;}if(isC3()){academic100();return;}if(isC2()){academic199();return;}if(!inSeason()){game();return;}const st=init190();newPanel('academic190','Portal acadêmico',`<div class="season-intro"><span>SEMANA 1</span><h2>Agenda de Godolkin</h2><p>Desempenho: ${st.stats.academico}%</p></div><details open class="s190-section"><summary>Segunda-feira</summary><p>08:30 Orientação · 10:00 Desenvolvimento de Poderes · 14:00 História dos Supers</p></details><details class="s190-section"><summary>Terça-feira</summary><p>09:00 Psicologia · 11:00 Programa de talentos · 16:00 Atividades livres (${st.free.tue}/2)</p></details><details class="s190-section"><summary>Sexta-feira</summary><p>10:00 Comunicação · 15:00 Clubes (${st.free.fri}/1) · 19:00 Ranking</p></details><h2>Atividades registradas</h2>${[['hart','Desenvolvimento de Poderes'],['reed','História dos Supers'],['sloane','Psicologia Super-Humana'],['blake','Comunicação e Imagem Pública']].map(([k,n])=>`<div class="s190-entry"><b>${n}</b><small>${safe(st.notes[k]||'Pendente')}${Number.isFinite(st.grades?.[k])?' · '+st.grades[k].toFixed(1).replace('.',',')+'/10':''}</small></div>`).join('')}<h2>Compromissos</h2><p>${save.flags.c1_promise?'Apresentação do curta de Otávio · Semana 4 · Pendente':'Nenhum compromisso pessoal assumido.'}</p>`);}
  function chains190(){
    if(!inSeason()){chainView();return;}
    screen='chains190';
    drawerOpen=false;
    const st=init190();
    const entries=Object.entries(st.chains||{});
    if(!entries.length){
      layout(`<main class="panel-view"><div class="panel"><div class="kicker">SISTEMA DE CONSEQUÊNCIAS</div><h1>Reação em Cadeia</h1><p class="fine">As consequências ainda não ocorreram em linhas novas do Capítulo I.</p><div class="button-row"><button class="secondary" data-action="chainLegacy">Consultar cadeias do prólogo</button><button class="primary" data-action="resume">Voltar à história</button></div></div></main>`);
      return;
    }
    const tiles=entries.map(([id,c])=>`<details name="chains119" class="chain-accordion119"><summary class="butterfly-tile is-unlocked"><b>🧬 ${safe(c.title)}</b><small>${c.status==='open'?'ATIVO':'CONCLUÍDO'} · ${c.updates.length} ${c.updates.length===1?'ETAPA':'ETAPAS'}</small></summary><div class="butterfly-detail"><div class="kicker">${c.status==='open'?'EFEITO EM ANDAMENTO':'EFEITO CONCLUÍDO'}</div><ol>${c.updates.map(u=>`<li><strong>${safe(u.chapter==='Prólogo'?'Prólogo':'Capítulo '+String(u.chapter).replace(/^Capítulo /,''))}</strong><span>${safe(chainText198(id,u))}</span></li>`).join('')}</ol></div></details>`).join('');
    const active=entries.filter(([,c])=>c.status==='open').length;
    layout(`<main class="panel-view"><div class="panel"><div class="kicker">SISTEMA DE CONSEQUÊNCIAS</div><h1>Reação em Cadeia</h1><p class="fine">${active} em andamento · ${entries.length-active} concluídas.</p><div class="chain-list119">${tiles}</div><div class="button-row"><button class="secondary" data-action="chainLegacy">Consultar cadeias do prólogo</button><button class="primary" data-action="resume">Voltar à história</button></div></div></main>`);

  }
  function people190(){castView();}
  function recap198(view=save){const st=view.season190||init190(), cp=view.checkpoints?.c1_morning, start=st.start198|| (cp?{rank:cp.perfil.ranking_campus,bonds:cp.bonds,stats:cp.season190?.stats}:null),hist=(view.history||[]).filter(h=>h.from?.startsWith('c1_'));const gains=CAST.map(c=>{const current=view.bonds?.[c.id]??0;const base=start?.bonds?.[c.id];const observed=hist.flatMap(h=>h.changes||[]).filter(x=>x.type==='bond'&&x.name===c.name).reduce((a,x)=>a+(Number(x.to)-Number(x.from)),0);return {name:c.name,delta:Number.isFinite(base)?current-base:observed,current};}).sort((a,b)=>Math.abs(b.delta)-Math.abs(a.delta));const activities=[['clara','Lado B'],['luka','Fora da estratégia'],['maya','Entre páginas'],['otavio','Antes dos créditos'],['matteo','Sem roteiro'],['zoe','Além da fotografia perfeita']].filter(([id])=>view.flags['c1_story_'+id]).map(x=>x[1]);if(view.visited.includes('c1_act_train'))activities.push('Treinamento complementar');if(view.visited.includes('c1_act_rest'))activities.push('Descanso');const choices=hist.filter(h=>h.importantDecision||decisionInfo(SCENES[h.from],SCENES[h.from]?.choices?.find(c=>c.label===h.label||c.legacyLabels?.includes(h.label))));return {st,start,gains,activities,choices,sceneCount:view.visited.filter(n=>n.startsWith('c1_')).length};}
  function chapterEnd190(){if(!save?.season190){chapters198();return;}const view=save.season190.c2?.c1Final||save;const {st,start,gains,activities,choices,sceneCount}=recap198(view);screen='chapterEnd190';drawerOpen=false;const rank=view.perfil.ranking_campus,initial=start?.rank??st.rankBase,delta=Number.isFinite(initial)?initial-rank:null;const metric=(label,value,detail='')=>`<div class="s190-stat"><small>${safe(label)}</small><b>${safe(value)}</b>${detail?`<small>${safe(detail)}</small>`:''}</div>`;const mins=Math.floor((st.activeMs198||0)/60000);const time=st.activeMs198?(mins?mins+' min':'Menos de 1 min'):'Não medido';let body='';if(recapTab198==='overview'){body=`<div class="s190-grid">${metric('Ranking inicial',Number.isFinite(initial)?'#'+initial:'Não registrado')}${metric('Ranking atual','#'+rank,delta===null?'':delta>0?'↑ '+delta+' posições':delta<0?'↓ '+Math.abs(delta)+' posições':'Sem alteração')}${metric('Domínio da mutação',st.stats.dominio+'%')}${metric('Desempenho acadêmico',st.stats.academico+'%')}${metric('XP',st.stats.xp)}${metric('Tempo ativo estimado',time,st.fullClock198?'':'A partir da atualização')}${metric('Cenas visitadas',sceneCount)}${metric('Cadeias em aberto',Object.values(st.chains||{}).filter(c=>c.status==='open').length)}</div><h2>Sua trajetória</h2><p>${safe([st.stats.xp>0?'Você participou do desenvolvimento da sua mutação.':'Você chegou ao fim da primeira semana.',save.flags.c1_talent?talentNarrative198():'',save.flags.c1_promise?'Você combinou de acompanhar a apresentação do curta de Otávio.':'',save.visited.includes('c1_nicolas')?'Você soube que a transferência de Nicolas Avelar ainda não estava concluída.':''].filter(Boolean).join(' '))}</p>`;}else if(recapTab198==='bonds'){body=`<h2>Vínculos nesta semana</h2><p class="fine">${start?'Variação desde o início do capítulo.':'Variações registradas no histórico disponível.'}</p>${gains.map(x=>`<div class="s190-entry"><b>${safe(x.name)}</b><small>${x.current}/100 · <span class="${x.delta>0?'positive':x.delta<0?'negative':''}">${x.delta>0?'+':''}${x.delta} afinidade</span></small></div>`).join('')}`;}else if(recapTab198==='activities'){body=`<h2>Atividades</h2><p>${st.free.tue+st.free.fri} períodos utilizados</p>${activities.map(n=>`<div class="s190-entry"><b>✓ ${safe(n)}</b></div>`).join('')||'<p class="fine">Nenhuma atividade pessoal concluída.</p>'}<h2>Compromissos</h2><p>${save.flags.c1_promise?'Curta de Otávio · Semana 4 · Pendente':'Nenhum compromisso pessoal registrado.'}</p>`;}else{body=`<h2>Decisões importantes</h2>${choices.map(h=>`<div class="s190-entry"><b>${safe(h.importantDecision?.title||SCENES[h.from]?.decisionTitle||SCENES[h.from]?.title)}</b><small>${safe(h.label)}</small></div>`).join('')||'<p class="fine">Nenhuma decisão registrada.</p>'}`;}layout(`<main class="panel-view"><div class="panel"><div class="kicker">CAPÍTULO I · ${st.chapterComplete||save.node==='c1_end'?'CONCLUÍDO':'RETROSPECTIVA'}</div><h1>Bem-vindo ao espetáculo</h1><div class="recap198-tabs">${[['overview','Resumo'],['bonds','Vínculos'],['activities','Atividades'],['choices','Decisões']].map(([id,label])=>`<button class="${recapTab198===id?'primary':'secondary'}" data-recap198="${id}" aria-pressed="${recapTab198===id}">${label}</button>`).join('')}</div>${body}<div class="chapter198-next"><small>A SEGUIR</small><h2>Capítulo II — O preço de subir</h2>${save.node==='c1_end'?'<button class="primary" data-action="start199">INICIAR CAPÍTULO II ›</button>':'<button class="secondary" data-action="resume">Retomar partida atual</button>'}</div><div class="button-row"><button class="primary" data-action="export">EXPORTAR SAVE</button><button class="secondary" data-action="chains190">Reação em Cadeia</button><button class="secondary" data-action="chapters198">Capítulos</button>${save.checkpoints?.c1_morning?'<button class="secondary" data-replay-act="c1_morning">Revisitar em slot vazio</button>':''}<button class="secondary" data-action="menu">Menu principal</button></div></div></main>`);}

  function chainStage(def, f) {
    let level = 0;
    for (let i = 0; i < def.steps.length; i++) {
      if (def.steps[i].when(f)) level = i + 1;
    }
    return level;
  }

  const RESOURCE_DEFAULTS={vitalidade:100,vitalidade_max:100,estresse:0,estresse_max:100};
  function normalizeResources(state){
    const src=state.recursos||{}; const r={...src};
    for(const [key,def] of Object.entries(RESOURCE_DEFAULTS)){
      const val=src[key]; const num=val===null||val===undefined||val===''?NaN:Number(val);
      r[key]=Number.isFinite(num)?Math.round(num):def;
    }
    for(const key of ['vitalidade','estresse']){
      r[key+'_max']=Math.max(1,Math.min(100,r[key+'_max']));
      r[key]=Math.max(0,Math.min(r[key+'_max'],r[key]));
    }
    state.recursos=r; return r;
  }
  function chapterInfo(n){return {id:n?.chapterId||DATA.meta.chapterId||'prologo',title:n?.chapterTitle||DATA.meta.chapterTitle||'Prólogo'};}
  function decisionInfo(n,c){
    if(!n||!(c?.important===true||(c?.important!==false&&n.decisionTitle)))return null;
    return {chapter:chapterInfo(n),title:c?.decisionTitle||n.decisionTitle||n.title};
  }
  function importantDecisionsHtml(){
    const groups=new Map();
    for(const h of save.history||[]){
      const n=SCENES[h.from], c=n?.choices?.find(x=>x.label===h.label||x.legacyLabels?.includes(h.label));
      const d=h.importantDecision||decisionInfo(n,c);
      if(!d?.chapter?.id||!d.title)continue;
      const key=d.chapter.id;
      if(!groups.has(key))groups.set(key,{title:d.chapter.title,items:[],seen:new Set()});
      const group=groups.get(key), unique=JSON.stringify([h.from,h.label]);
      if(group.seen.has(unique))continue;
      group.seen.add(unique);group.items.push({title:d.title,label:h.label});
    }
    return [...groups.values()].map(group=>`<details class="extra-panel decisions128"><summary><b>${safe(group.title)} · ${group.items.length} decisões</b></summary><ol class="history">${group.items.map(x=>`<li><small>${safe(x.title)}</small><span>${safe(x.label)}</span></li>`).join('')}</ol></details>`).join('')||'<p class="fine">Nenhuma decisão importante registrada ainda.</p>';
  }
  function applyResourceChange(choice,to,changes,repeated){
    const r=normalizeResources(save);
    if(repeated)return;
    const reset=save.node.startsWith('infancia_')&&to==='recrutamento_vought';
    for(const key of ['vitalidade','estresse']){
      const before=r[key], raw=Number(choice.cost?.[key]||0);
      const delta=Number.isFinite(raw)?raw:0;
      let after=reset?(key==='vitalidade'?r[key+'_max']:0):before+delta;
      if(!reset&&key==='vitalidade'&&delta>0&&save.perfil.caracteristicas?.includes('metabolismo'))after+=1;
      after=Math.max(0,Math.min(r[key+'_max'],Math.round(after)));
      r[key]=after;
      if(after!==before)changes.push({name:key==='vitalidade'?'Vitalidade':'Estresse',from:before,to:after,type:'resource',improved:key==='vitalidade'?after>before:after<before});
    }
  }
  function resourceFeedback(){
    if(!readingPrefs.notices)return '';
    const last=save.history?.at(-1);
    if(last?.to!==save.node)return '';
    const changes=(last.changes||[]).filter(c=>c.type==='resource'||c.type==='attribute'||c.type==='level');
    if(!changes.length)return '';
    return `<div class="fine resource-feedback" role="status">${changes.map(c=>c.type==='level'?safe(c.name)+' desbloqueado':`${safe(c.name)} ${c.to>c.from?'+':''}${c.to-c.from} ${c.name==='XP de mutação'?'XP':'p.p.'}`).join(' · ')}</div>`;
  }

  function affinityFeedback(){
    if(!inSeason()||!readingPrefs.notices)return '';
    const last=save.history?.at(-1);
    if(last?.to!==save.node)return '';
    const changes=(last.changes||[]).filter(c=>['bond','romance'].includes(c.type)&&c.from!==c.to);
    if(!changes.length)return '';
    return `<div class="affinity-feedback" role="status"><span class="affinity-feedback-label">VÍNCULOS</span>${changes.map(c=>`<span class="affinity-change ${c.to>c.from?'positive':'negative'}">${safe(c.name)} · ${c.to>c.from?'+':''}${c.to-c.from} ${c.type==='romance'?'romance':'afinidade'}</span>`).join('')}</div>`;
  }

  // Lossless compressed browser storage. JSON exports retain their original format.
  const PACK112='GV112D:', OLD_PACK112='GV112Z:';
  function isPacked112(raw){return raw.startsWith(PACK112)||raw.startsWith(OLD_PACK112);}
  // Intern equal JSON subtrees across the main state and its saved checkpoints.
  // Decoding creates independent copies, so replaying never mutates a checkpoint.
  let packedCheckpointCache112=null;
  function dedup112(value){
    const checkpoints=value.checkpoints,keys=Object.keys(checkpoints||{});
    const cache=packedCheckpointCache112;
    let base=cache&&cache.source===checkpoints&&cache.keys.length===keys.length&&keys.every((k,i)=>k===cache.keys[i]&&checkpoints[k]===cache.values[i])?cache:null;
    let nodes=base?base.nodes.slice():[],seen=base?new Map(base.seen):new Map(),memo=new WeakMap();
    function encode(v){
      if(v===null||typeof v!=='object')return v===undefined?null:v;
      if(memo.has(v))return [memo.get(v)];
      const row=[Array.isArray(v)?0:1];
      if(Array.isArray(v)){for(let i=0;i<v.length;i++)row.push(encode(v[i]));}
      else {for(const k of Object.keys(v))if(v[k]!==undefined)row.push(k,encode(v[k]));}
      const key=JSON.stringify(row);let id=seen.get(key);
      if(id===undefined){id=nodes.length;nodes.push(row);seen.set(key,id);}
      memo.set(v,id);return [id];
    }
    if(checkpoints){
      if(!base){const cp=encode(checkpoints);base={source:checkpoints,keys,values:keys.map(k=>checkpoints[k]),nodes:nodes.slice(),seen:new Map(seen),id:cp[0]};packedCheckpointCache112=base;}
      memo.set(checkpoints,base.id);
    }
    const root=encode(value);return [nodes,root];
  }
  function expand112(data){
    const [nodes,root]=data;if(!Array.isArray(nodes))throw Error('Save inválido');
    function expand(v,limit=nodes.length){
      if(!Array.isArray(v))return v;
      const id=v[0];if(v.length!==1||!Number.isInteger(id)||id<0||id>=limit)throw Error('Referência inválida');
      const row=nodes[id];if(!Array.isArray(row))throw Error('Registro inválido');
      if(row[0]===0)return row.slice(1).map(x=>expand(x,id));
      if(row[0]!==1||row.length%2!==1)throw Error('Registro inválido');
      const obj={};for(let j=1;j<row.length;j+=2)Object.defineProperty(obj,row[j],{value:expand(row[j+1],id),enumerable:true,writable:true,configurable:true});return obj;
    }
    return expand(root);
  }
  function encodeSave112(state){
    if((state.visited?.length||0)<12)return JSON.stringify(state);
    const bytes=window.pako.deflate(JSON.stringify(dedup112(state)),{level:1});let binary='';
    for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384));
    return PACK112+btoa(binary);
  }
  function decodeSave112(raw){
    if(!isPacked112(raw))return JSON.parse(raw);
    const prefix=raw.startsWith(PACK112)?PACK112:OLD_PACK112;
    const binary=atob(raw.slice(prefix.length));const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));
    const parsed=JSON.parse(window.pako.inflate(bytes,{to:'string'}));return prefix===PACK112?expand112(parsed):parsed;
  }
  let storageWarning112=false;
  function readSlot(n) {
    try {
      const raw = localStorage.getItem(SAVE_KEY + n);
      if (!raw) return null;
      const obj = decodeSave112(raw);
      if (obj && obj.game === 'genv-campus-godolkin' && SCENES[obj.node]) {
        if (!obj.romance) obj.romance = { ...BASE_ROMANCE };
        if (typeof obj.lastRankDelta !== 'number') obj.lastRankDelta = 0;
        normalizeResources(obj);
        return obj;
      }
      return null;
    } catch {
      return null;
    }
  }

  function store() {
    if (!save) return;
    normalizeResources(save);
    snapshot206(true);
    syncTrophies100(save);
    save.version = DATA.meta.version;
    save.updated = Date.now();
    try {
      localStorage.setItem(SAVE_KEY + slot, encodeSave112(save));
      storageWarning112=false;
    } catch (e) {
      console.warn('Erro ao salvar no localStorage', e);
      if(!storageWarning112){storageWarning112=true;alert('Não foi possível salvar o progresso no navegador. Exporte seu save para evitar perder as últimas decisões.');}
    }
  }

  function enter() {
    save = readSlot(slot);
    if(save){try{const raw=localStorage.getItem(SAVE_KEY+slot);if(raw&&!isPacked112(raw)&&raw.length>=40000){const packed=encodeSave112(save);if(packed.length<raw.length)localStorage.setItem(SAVE_KEY+slot,packed);}}catch{}}
    return save;
  }

  function getAttrLabel(attrId) {
    return ATRIBUTOS_INFO.find(a => a.id === attrId)?.nome || attrId;
  }

  function getTraitLabel(traitId) {
    return CARACTERISTICAS.find(c => c.id === traitId)?.nome || traitId;
  }

  function getRelationshipStatus(val, romVal = 0) {
    // Interest is separate from friendship; it never establishes a relationship.
    if (val >= 75) return { label: 'Confiança Plena / Aliado Próximo', cls: 'positive' };
    if (val >= 55) return { label: 'Amigável / Boa Intimidade', cls: 'positive' };
    if (val >= 40) return { label: 'Colega de Campus / Aproximando-se', cls: '' };
    if (val >= 25) return { label: 'Recém-Conhecidos / Cautela Inicial', cls: '' };
    return { label: 'Tensão / Desconfiança Aberta', cls: 'negative' };
  }

  function wordmark(hero = false) {
    return `<span class="gv-wordmark${hero ? ' gv-wordmark--hero' : ''}">
      <span class="gv-wordmark-top">CAMPUS GODOLKIN</span>
      <span class="gv-wordmark-bottom">GEN<span class="gv-wordmark-v">V</span></span>
    </span>`;
  }

  function header() {
    return `<header class="app-header">
      <button class="brand" data-action="menu" aria-label="Menu principal">${wordmark()}</button>
      <div class="header-right">
        <span class="header-status">${screen === 'menu' ? 'VOUGHT // DOSSIÊ' : (screen==='preview132'?'CAPÍTULO VII · PRÉVIA':isC6()?'CAPÍTULO VI · V1.3.2':isC5()?'CAPÍTULO V · V1.3.2':isC4()?'CAPÍTULO IV · V1.3.2':isC3()?'CAPÍTULO III · V1.3.2':isC2()?'CAPÍTULO II · V1.3.2':isC1()?'CAPÍTULO I · V1.3.2':'PRÓLOGO · V1.3.2')}</span>
        <button class="menu-btn" data-action="drawer" aria-expanded="${drawerOpen}">
          <span class="menu-btn-bars">${drawerOpen ? '✕' : '☰'}</span>
          <span>${drawerOpen ? 'FECHAR' : 'MENU'}</span>
        </button>
      </div>
    </header>
    ${drawerOpen ? `<nav class="drawer drawer190" aria-label="Menu do jogo">
      ${save?'<button class="drawer-resume" data-action="resume">▶ Retomar história</button><button data-action="restartCurrent112" '+(restartable112(currentChapter112())?'':'disabled')+'>↺ Recomeçar capítulo atual</button>':''}
      ${save?`<details open><summary>Meu aluno</summary><button data-action="${inSeason()?'profile190':'dossier'}">Perfil e atributos</button>${inSeason()?'<button data-action="mutation190">Mutação</button><button data-action="academic190">Portal acadêmico</button>':''}<button data-action="convictions">Convicções</button></details>`:''}
      <details><summary>Campus</summary>${save?'<button data-action="map">Mapa</button><button data-action="phone">Celular</button>':''}<button data-action="ranking">Ranking oficial</button><button data-action="${inSeason()?'people190':'cast'}">Pessoas do campus</button></details>
      <details><summary>História e consequências</summary><button data-action="chapters198">Capítulos</button>${save?'<button data-action="journal">Diário de escolhas</button><button data-action="album120">Álbum da temporada</button><button data-action="dialogues">Histórico de diálogos</button><button data-action="investigation">Arquivo F-01</button><button data-action="acts">Pontos de salvamento</button>':''}<button data-action="${inSeason()?'chains190':'chain'}">Reação em Cadeia</button><button data-action="achievements100">Conquistas</button><button data-action="gallery">Galeria de finais</button></details>
      <details><summary>Partidas e ajustes</summary><button data-action="slots">Partidas e slots</button><button data-action="export">Exportar save</button><button data-action="import">Importar save</button><button data-action="reading">Leitura</button><button data-action="menu">Tela inicial</button></details>
    </nav>` : ''}`;
  }

  function toggleDrawer119(){
    if(!drawerOpen&&track198())store();drawerOpen=!drawerOpen;
    const old=root.querySelector('.app-header');if(!old)return;
    root.querySelector('.drawer190')?.remove();old.outerHTML=header();if(!drawerOpen)beginClock198();
  }

  function toastsHtml() {
    if (screen !== 'game' || !readingPrefs.notices) return '';
    let html = '';
    if (rankFlash) {
      const up = rankFlash.diff > 0;
      html += `<div class="rank-toast ${up ? 'is-up' : 'is-down'}" id="rank-toast" role="status" title="Toque para ver o Ranking">
        <span class="rk-arrow">${up ? '▲' : '▼'}</span>
        <span>
          <b>${up ? `SUBIU NO RANKING (+${rankFlash.diff})` : `CAIU NO RANKING (${rankFlash.diff})`}</b>
          <small>#${rankFlash.from} → #${rankFlash.to} · ${safe(getRankTier(rankFlash.to))}</small>
        </span>
      </div>`;
    }
    if (chainFlash) {
      html += `<div class="butterfly-notice" id="bf-toast" role="status" style="${rankFlash ? 'top:154px;' : ''}" title="Toque para fechar">
        <span class="bf-icon">🧬</span>
        <span>
          <b>${safe(chainFlash.isNew ? 'Nova Reação em Cadeia' : 'Reação em Cadeia Atualizada')}</b>
          <small>${safe(chainFlash.title)}</small>
        </span>
      </div>`;
    }
    if (memoryFlash.length) html += `<div class="memory-toast" role="status">◈ ${memoryFlash.map(id => safe(getFirstName(CAST.find(x=>x.id===id)?.name || id))).join(' e ')} ${memoryFlash.length>1?'se lembrarão':'se lembrará'} disso.</div>`;
    if(achievementFlash100.length)html+=`<div class="achievement100-toast" role="status">🏆 <div><b>CONQUISTA DESBLOQUEADA</b><small>${achievementFlash100.map(safe).join(' · ')}</small></div></div>`;
    return html;
  }

  function scheduleToastDismiss() {
    if(achievementFlash100.length)setTimeout(()=>{achievementFlash100=[];document.querySelector?.('.achievement100-toast')?.remove();},4000);
    if (memoryTimer) clearTimeout(memoryTimer);
    if (memoryFlash.length) memoryTimer=setTimeout(()=>{memoryFlash=[];document.querySelector(".memory-toast")?.remove();},5500);
    if (chainTimer) clearTimeout(chainTimer);
    if (rankTimer) clearTimeout(rankTimer);
    if (chainFlash) {
      chainTimer = setTimeout(() => {
        chainFlash = null;
        document.getElementById('bf-toast')?.remove();
      }, 4200);
    }
    if (rankFlash) {
      rankTimer = setTimeout(() => {
        rankFlash = null;
        document.getElementById('rank-toast')?.remove();
      }, 4600);
    }
  }

  const PREF_KEY='genv_reading_prefs_v18', GALLERY_KEY='genv_endings_v18';
  function localRead(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}}
  function localWrite(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch{}}
  let readingPrefs={size:'normal',immersive:false,notices:true,...localRead(PREF_KEY,{})};
  TROPHIES100.push(['c6_complete',6,'Horas perdidas','Conclua o Capítulo VI.',s=>s.visited?.includes('c6_end')],['c6_notes',6,'Déjà-vu','Reconstrua uma contradição.',s=>s.season190?.c6?.fragments?.includes('notas')],['c6_photo',6,'Uma imagem não mente?','Encontre a fotografia contraditória.',s=>s.visited?.includes('c6_photo')],['c6_fair',6,'Nem tudo é o que parece','Questione uma acusação sem provas.',s=>s.flags?.c6_fair===true],['c6_sloane',6,'O que ficou de fora','Conheça a história de Otávio.',s=>s.visited?.includes('c6_sloane_out')],['c6_clara',6,'O silêncio também machuca','Enfrente a verdade sobre a visita.',s=>s.flags?.c6_clara_late===true,true],['c6_maya',6,'Além das luvas','Conheça a infância de Maya.',s=>s.visited?.includes('c6_echo_mayaend'),true],['c6_echo',6,'Ecos do passado','Explore as lembranças compartilhadas.',s=>s.visited?.includes('c6_echo_exit'),true],['c6_seven',6,'Sete histórias','Explore as sete lembranças.',s=>C6_ECHOS.every(id=>s.visited?.includes(id==='origin'?'c6_echo_origin_end':'c6_echo_'+id+'end'))],['c6_fragments',6,'Juntando os pedaços','Reconstrua os fragmentos disponíveis.',s=>s.visited?.includes('c6_end')&&(s.season190?.c6?.fragments?.length||0)>=(C5_FRIENDS.includes(s.flags?.c5_confidant)?6:5)]);
  const ACTS={c6_start:'Capítulo VI · O dia seguinte',c6_caldwell:'Capítulo VI · Um potencial incomum',c6_meeting:'Capítulo VI · Perto demais',c6_wake:'Capítulo VI · Horas perdidas',c6_photo:'Capítulo VI · Fragmentos',c6_otavio_intro:'Capítulo VI · Não confio mais em mim',c6_maya_reveal:'Capítulo VI · A revelação',c6_echo_hub:'Capítulo VI · Ecos do passado',c6_separation:'Capítulo VI · Depois da verdade',c5_start:'Capítulo V · De onde viemos',c5_augusto:'Capítulo V · Sobrenomes de peso',c5_free1:'Capítulo V · Antes de Godolkin',c5_invest_start:'Capítulo V · O que ninguém contou',c5_train_intro:'Capítulo V · Além dos limites',c5_past:'Capítulo V · Escolhas que nos definem',c5_f01_meet:'Capítulo V · Projeto F-01',c5_party_start:'Capítulo V · Até amanhã',c4_start:'Capítulo IV · Novas expectativas',c4_sponsor_intro:'Capítulo IV · O preço da fama',c4_free_intro:'Capítulo IV · Mais do que amigos',c4_train_intro:'Capítulo IV · Entre gigantes',c4_invest_intro:'Capítulo IV · A versão oficial',c4_augusto:'Capítulo IV · Por trás da publicidade',c4_gala_prep:'Capítulo IV · A imagem perfeita',c4_final_meet:'Capítulo IV · O que não pode ser mostrado',c3_start:"Capítulo III · A vida continua",c3_program:"Capítulo III · Fora dos registros",c3_free1:"Capítulo III · Longe das câmeras",c3_festival_intro:"Capítulo III · Festival",c3_before_film:"Capítulo III · Antes dos créditos",c2_start:'Capítulo II · Segunda-feira',c2_hart:'Capítulo II · Desenvolvimento',c2_free:'Capítulo II · Tempo livre',c2_friday:'Capítulo II · Desafio de Ascensão',c1_morning:'Capítulo I · A manhã seguinte',c1_hart:'Capítulo I · Desenvolvimento de poderes',c1_tuesday:'Capítulo I · Terça-feira',c1_friday:'Capítulo I · Sexta-feira',origem_roteador:'O despertar',recrutamento_vought:'O recrutamento',chegada_campus:'Chegada a Godolkin',arena_1:'Avaliação na arena',aula_1:'A aula inaugural',festa_1:'A noite na Torre Norte'};
  const AXES=[['coletividade','Individualismo','Coletividade'],['integridade','Ambição','Integridade'],['idealismo','Pragmatismo','Idealismo'],['questionamento','Conformidade','Questionamento'],['espontaneidade','Cautela','Espontaneidade']];
  const PARTY_VISITS=['festa_2','festa_zoe','festa_amigos','festa_lounge','festa_salao','festa_pista'];
  function partyCount(){return PARTY_VISITS.filter(id=>save.visited.includes(id)).length;}
  function checkpointScene112(node){return !!(ACTS[node]||CHAPTERS_198.some(c=>chapterAvailable198(c)&&c.start===node));}
  function snapshotAct(){if(!save||!checkpointScene112(save.node))return;save.checkpoints||={};if(save.checkpoints[save.node])return;const {checkpoints, ...state}=save;save.checkpoints[save.node]=JSON.parse(JSON.stringify(state));}
  function restoreAct(id){if(!validCheckpoint112(save,id))return;const target=emptySlots112()[0];if(!target){alert('Libere um slot antes de revisitar um ato. A partida atual foi preservada.');return;}const restored=checkpointCopy112(save,id,target,syncTrophies100(save));if(!restored)return;try{if(localStorage.getItem(SAVE_KEY+target)!==null)throw Error('Slot ocupado');localStorage.setItem(SAVE_KEY+target,encodeSave112(restored));}catch{alert('Não foi possível criar a revisita. A partida atual foi preservada.');return;}save=restored;slot=target;clearTimelineUI112();game();}
  function recordEnding(){if(!save||save.node!=='end')return null;const result=save.prologueEnding ||= endingResult();const gallery=localRead(GALLERY_KEY,{});gallery[result[0]]=true;localWrite(GALLERY_KEY,gallery);return result;}
  function layout(body) {
    if(track198())store();
    root.innerHTML = `<div class="layout${screen === 'menu' ? ' layout--home' : ''} reading-${['small','normal','large'].includes(readingPrefs.size)?readingPrefs.size:'normal'} ${readingPrefs.immersive&&screen==='game'?'immersive-play':''}">
      ${header()}
      ${body}
      ${toastsHtml()}
      <footer class="app-footer">
        <span>GEN V: CAMPUS GODOLKIN · TEMPORADA I · V1.3.2</span>
        <span class="vought-footer-mark">V7 VOUGHT</span>
      </footer>
    </div>`;
    scheduleToastDismiss();
    beginClock198();
  }

  function menu(keepDrawer = false) {
    if(track198())store();
    screen = 'menu';
    if (!keepDrawer) drawerOpen = false;
    chainFlash = null;
    rankFlash = null;
    memoryFlash = [];

    const hasSave = !!enter();for(const n of [1,2,3])syncTrophies100(readSlot(n));
    const firstName = hasSave ? getFirstName(save.perfil.nome) : '';
    layout(`<main class="menu-view">
      <div class="menu-art" aria-hidden="true"></div>
      <div class="menu-body">
        <div class="kicker">UNIVERSIDADE GODOLKIN • CALOUROS</div>
        <h1 class="menu-wordmark">${wordmark(true)}</h1>
        <div><span class="torn-strip">PODER, RANKING E SEGREDOS SOB O CAMPUS.</span></div>
        <p class="menu-lead">Crie seu estudante, descubra suas habilidades e explore os segredos da Vought enquanto disputa uma posição no Ranking Oficial de Godolkin.</p>
        <div class="torn-quote-box">
          <p>“No Campus Godolkin, ser o número um salva sua vida — ou coloca um alvo nas suas costas.”</p>
          <span class="torn-quote-watermark">V7</span>
        </div>
        <div class="menu-stack-buttons">
          ${hasSave ? `<button class="primary" data-action="resume">CONTINUAR · ${safe(firstName.toUpperCase())} · ${isC6()?'CAP. VI':isC5()?'CAP. V':isC4()?'CAP. IV':isC3()?'CAP. III':isC2()?'CAP. II':isC1()?'CAP. I':'PRÓLOGO'} <span>›</span></button>` : ''}
          <button class="${hasSave ? 'secondary' : 'primary'}" data-action="new">${hasSave ? 'NOVO ALUNO (RECOMEÇAR)' : 'CRIAR ALUNO E INICIAR'} <span>›</span></button>
          <button class="secondary" data-action="chapters198">CAPÍTULOS · TEMPORADA I <span>›</span></button><button class="secondary" data-action="achievements100">🏆 CONQUISTAS</button><button class="secondary" data-action="slots">PARTIDAS E SLOTS</button>
          <div class="home-shortcuts"><button class="secondary" data-action="${inSeason()?'people190':'cast'}">PESSOAS</button><button class="secondary" data-action="ranking">RANKING</button><button class="secondary" data-action="${inSeason()?'chains190':'chain'}">REAÇÃO EM CADEIA</button><button class="secondary" data-action="reading">AJUSTES</button></div>
          <button class="quiet" data-action="import">IMPORTAR SAVE</button>
        </div>
      </div>
    </main>`);
  }

  function creator() {
    screen = 'creator';
    drawerOpen = false;
    if (!draft) resetDraft();

    const stepTitles = [
      'Etapa 1 de 6 • Identidade & Arquétipo',
      'Etapa 2 de 6 • Mutação Exclusiva (Composto V)',
      'Etapa 3 de 6 • 8 Características',
      'Etapa 4 de 6 • 5 Atributos (7 Pontos)',
      'Etapa 5 de 6 • Origem e motivação',
      'Etapa 6 de 6 • Revisão da matrícula'
    ];

    let stepHtml = '';
    let canAdvance = false;
    let nextLabel = 'Próximo ›';

    if (creatorStep === 1) {
      canAdvance = draft.nome.trim().length >= 2;
      nextLabel = 'Próximo: Poder ›';
      stepHtml = `
        <div class="field-group">
          <label for="inp-nome">Nome Completo do Estudante *</label>
          <input id="inp-nome" class="field-input" type="text" maxlength="28" placeholder="Ex: Gabriel Vance" value="${safe(draft.nome)}">
          <small class="fine">Nos diálogos do dia a dia, os alunos chamarão você pelo seu primeiro nome.</small>
        </div>
        <div class="form-grid-2">
          <div class="field-group">
            <label for="sel-idade">Idade (Ingresso como Calouro · 1º Ano)</label>
            <select id="sel-idade" class="field-input">
              <option value="18" ${draft.idade === 18 ? 'selected' : ''}>18 anos (Calouro · 1º Ano)</option>
              <option value="19" ${draft.idade === 19 ? 'selected' : ''}>19 anos (Calouro · 1º Ano)</option>
              <option value="20" ${draft.idade === 20 ? 'selected' : ''}>20 anos (Calouro · 1º Ano)</option>
            </select>
          </div>
          <div class="field-group">
            <label for="sel-pronomes">Pronomes</label>
            <select id="sel-pronomes" class="field-input">
              <option value="ele/dele" ${draft.pronomes === 'ele/dele' ? 'selected' : ''}>Ele / Dele</option>
              <option value="ela/dela" ${draft.pronomes === 'ela/dela' ? 'selected' : ''}>Ela / Dela</option>
              <option value="elu/delu" ${draft.pronomes === 'elu/delu' ? 'selected' : ''}>Elu / Delu</option>
            </select>
          </div>
        </div>
        <h2>Personalidade / Arquétipo</h2>
        <div class="option-cards">
          ${ARQUETIPOS.map(a => `
            <button type="button" class="opt-card ${draft.arquetipo === a.id ? 'selected' : ''}" data-pick-arq="${a.id}">
              <div class="opt-card-top">
                <span class="opt-card-title">${safe(a.nome)}</span>
                <span class="opt-badge">${safe(a.tag)}</span>
              </div>
              <span class="opt-card-desc">${safe(a.desc)}</span>
            </button>
          `).join('')}
        </div>
      `;
    } else if (creatorStep === 2) {
      canAdvance = !!draft.poder_id;
      nextLabel = 'Próximo: Características ›';
      stepHtml = `
        <p class="fine">Escolha uma das 11 mutações. Cada habilidade tem sua própria história na infância e adolescência.</p>
        <div class="option-cards">
          ${PODERES.map(p => `
            <button type="button" class="opt-card ${draft.poder_id === p.id ? 'selected' : ''}" data-pick-pod="${p.id}">
              <span class="opt-card-title">${safe(p.nome)}</span>
              <span class="opt-card-desc">${safe(p.desc)}</span>
              <span class="opt-card-cost">${safe(p.custo)}</span>
            </button>
          `).join('')}
        </div>
      `;
    } else if (creatorStep === 3) {
      const count = draft.caracteristicas.length;
      canAdvance = traitCount("normal")===5 && traitCount("flaw")===3;
      nextLabel = count === 8 ? 'Próximo: Atributos ›' : `Escolha ${8 - count} restante(s)`;
      stepHtml = `
        <div class="sticky-counter">
          <span>Características do Personagem</span>
          <b>${traitCount("normal")} / 5 qualidades · ${traitCount("flaw")} / 3 defeitos</b>
        </div>
        <p class="fine">Selecione 5 qualidades e 3 defeitos.</p>
        <div class="traits-grid">
          ${CARACTERISTICAS.map(t => {
            const active = draft.caracteristicas.includes(t.id);
            return `<button type="button" class="trait-btn ${t.tipo === 'flaw' ? 'flaw' : ''} ${active ? 'selected' : ''}" data-toggle-trait="${t.id}">
              <strong>${safe(t.nome)}</strong>
              <small>${safe(t.sub)}</small>
            </button>`;
          }).join('')}
        </div>
      `;
    } else if (creatorStep === 4) {
      const used = Object.values(draft.atributos).reduce((a, b) => a + b, 0) - 5;
      const left = 7 - used;
      canAdvance = left === 0;
      nextLabel = left === 0 ? 'Próximo: Histórico ›' : `Distribua ${left} ponto(s)`;
      stepHtml = `
        <div class="sticky-counter">
          <span>Pontos Livres Restantes</span>
          <b>${left}</b>
        </div>
        <p class="fine">Todos os atributos começam em 1. Distribua os 7 pontos livres (máximo 4 na criação).</p>
        <div class="attr-list">
          ${ATRIBUTOS_INFO.map(a => {
            const val = draft.atributos[a.id];
            return `<div class="attr-item">
              <div class="attr-item-info">
                <strong>${safe(a.nome)}</strong>
                <span>${safe(a.desc)}</span>
              </div>
              <div class="attr-stepper">
                <button type="button" class="step-circle" data-attr="${a.id}" data-delta="-1" ${val <= 1 ? 'disabled' : ''}>-</button>
                <span class="attr-num">${val}</span>
                <button type="button" class="step-circle" data-attr="${a.id}" data-delta="1" ${(val >= 4 || left <= 0) ? 'disabled' : ''}>+</button>
              </div>
            </div>`;
          }).join('')}
        </div>
        ${draft.atributos.controle === 1 ? '<div class="warning-banner">⚠️ Alerta Vought: Com Controle em nível 1, você corre maior risco de perder o controle dos poderes sob pressão.</div>' : ''}
      `;
    }

    if (creatorStep === 5) {
      canAdvance = true; nextLabel = 'Revisar matrícula ›';
      stepHtml = `<h2>Histórico familiar</h2><div class="option-cards">${ORIGENS.map(o=>`<button class="opt-card ${draft.origem===o.id?'selected':''}" data-origin="${o.id}"><strong>${safe(o.nome)}</strong><small>${safe(o.desc)}</small></button>`).join('')}</div><h2>Motivação pessoal</h2><div class="option-cards">${MOTIVOS.map(o=>`<button class="opt-card ${draft.motivacao===o.id?'selected':''}" data-motive="${o.id}">${safe(o.nome)}</button>`).join('')}</div>`;
    } else if (creatorStep === 6) {
      canAdvance = true; nextLabel = 'Confirmar matrícula e iniciar ›';
      stepHtml = `<section class="admission-record"><div class="kicker">VOUGHT INTERNATIONAL // DOCUMENTO CONFIDENCIAL</div><h2>${safe(draft.nome)}</h2><p>${draft.idade} anos · ${safe(draft.pronomes)} · 1º ano · Ranking inicial #48</p><p><b>Arquétipo:</b> ${safe(labelOf(ARQUETIPOS,draft.arquetipo))}</p><p><b>Mutação:</b> ${safe(labelOf(PODERES,draft.poder_id))}</p><p><b>Origem:</b> ${safe(labelOf(ORIGENS,draft.origem))}</p><p><b>Motivação:</b> ${safe(labelOf(MOTIVOS,draft.motivacao))}</p>${ATRIBUTOS_INFO.map(a=>`<div class="admission-attr"><span>${safe(a.nome)}</span><meter min="0" max="4" value="${draft.atributos[a.id]}"></meter><b>${draft.atributos[a.id]}/4</b></div>`).join('')}<p><b>Características:</b> ${safe(draft.caracteristicas.map(getTraitLabel).join(' · '))}</p><div class="kicker">SITUAÇÃO: ADMITIDO</div></section>`;
    }
    layout(`<main class="panel-view">
      <div class="panel">
        <div class="stepper">
          ${[1, 2, 3, 4, 5, 6].map(i => `<div class="step-pill ${i < creatorStep ? 'done' : i === creatorStep ? 'active' : ''}"></div>`).join('')}
        </div>
        <div class="kicker">${stepTitles[creatorStep - 1]}</div>
        <h1>Ficha de Matrícula</h1>
        ${stepHtml}
        <div class="button-row">
          <button type="button" class="secondary" data-action="creator-back">${creatorStep === 1 ? 'Cancelar' : '‹ Voltar'}</button>
          <button type="button" class="primary" id="btn-creator-next" data-action="creator-next" ${canAdvance ? '' : 'disabled'}>${nextLabel}</button>
        </div>
      </div>
    </main>`);
  }

  function finishCreation() {
    save = {
      game: 'genv-campus-godolkin',
      version: '1.3.2',
      slot,
      node: DATA.meta.start,
      perfil: {
        nome: draft.nome.trim(),
        idade: draft.idade,
        ano: '1º Ano (Calouro)',
        pronomes: draft.pronomes,
        arquetipo: draft.arquetipo,
        origem: draft.origem, motivacao: draft.motivacao, personalidade: draft.arquetipo,
        poder_id: draft.poder_id,
        caracteristicas: [...draft.caracteristicas],
        ranking_campus: 48
      },
      lastRankDelta: 0,
      atributos: { ...draft.atributos },
      recursos: {
        vitalidade: 100,
        vitalidade_max: 100,
        estresse: 0,
        estresse_max: 100
      },
      flags: {},
      personalidadePontos: {[draft.arquetipo]: 2},
      bonds: { ...BASE_BONDS },
      romance: { ...BASE_ROMANCE },
      history: [],
      visited: [DATA.meta.start],
      updated: Date.now()
    };
    snapshotAct();
    store();
    screen = 'game';
    render();
  }

  // V1.3.2 — fictional family names; no changes to story progress or scores.
  function familyName121(value){return typeof value==='string'?value.replace(/[\u0000-\u001f\u007f:]/g,' ').replace(/\s+/g,' ').trim().slice(0,60):'';}
  function familySpeaker121(token){const f=save?.perfil?.familia121||{};const k={'{MAE}':'mae','{PAI}':'pai','{RESPONSAVEL}':'responsavel'}[token];return k?familyName121(f[k])||({mae:'Mãe',pai:'Pai',responsavel:'Responsável'}[k]):token;}
  function familyRequired121(){return !!save&&!save.perfil?.familia121?.confirmed&&(/^c5_origin_/.test(save.node)||['c5_start','c5_family_gate','c5_lunch_family'].includes(save.node));}
  function familyForm121(){
    screen='family121';const f=save.perfil.familia121||{};const guardian=save.perfil.origem==='confidencial';
    const field=(id,label,placeholder)=>`<div class="field-group"><label for="family121-${id}">${label}</label><input class="field-input" id="family121-${id}" name="${id}" type="text" maxlength="60" autocomplete="off" value="${safe(familyName121(f[id]))}" placeholder="${placeholder}"></div>`;
    layout(`<main class="panel-view"><div class="panel"><div class="kicker">CAPÍTULO V · PERSONALIZAÇÃO</div><h1>Sua família</h1><p>Escolha os nomes fictícios dos familiares do seu personagem para a Semana das Famílias. Eles aparecerão nos diálogos.</p><form id="family121-form">${field('mae','Nome da mãe','Ex.: Helena')}${field('pai','Nome do pai','Ex.: André')}${guardian?field('responsavel','Nome da pessoa responsável pela visita','Ex.: Alex'):''}<p class="fine">${guardian?'Nesta origem, a visita é feita pela pessoa responsável por você. ':''}Se deixar um nome em branco, será usado o parentesco. Os nomes ficam no save deste personagem.</p><button class="primary" type="submit">Confirmar e continuar</button></form></div></main>`);
  }
  function confirmFamily121(fields){if(!save||!familyRequired121())return false;const old=save.perfil.familia121||{};save.perfil.familia121={confirmed:true,mae:familyName121(fields.mae),pai:familyName121(fields.pai),responsavel:familyName121(fields.responsavel??old.responsavel)};store();game();return true;}

  function formatNarrative(raw) {
    const fullName = save?.perfil?.nome || 'Calouro';
    const firstName = getFirstName(fullName);
    const text = String(raw || '')
      .replaceAll('{NOME_COMPLETO}', fullName)
      .replaceAll('{NOME}', firstName);
    return text.split(/\n\s*\n|\n/g).map(s => s.trim()).filter(Boolean).map(s => {
      const m = s.match(/^([^:]{2,28}):\s*(—\s*.+)$/u);
      if (m && m[1] === 'VOCÊ') return `<div class="line spoken protagonist-line"><strong>${safe(firstName.toUpperCase())} · VOCÊ</strong><span>${safe(m[2])}</span></div>`;
      if (m) return `<div class="line spoken"><strong>${safe(familySpeaker121(m[1]))}</strong><span>${safe(m[2])}</span></div>`;
      if (/^(PRIMEIRO DIA|FIM DO PRÓLOGO|\[COMUNICADO)/.test(s)) return `<p class="line big-emphasis">${safe(s)}</p>`;
      return `<p class="line narration">${safe(s)}</p>`;
    }).join('');
  }

  const clampSocial=v=>Math.max(0,Math.min(100,v));
  function socialFor(id){
    const base=BASE_BONDS[id]??28;
    if(!save)return {trust:base,respect:30,rivalry:10,closeness:15};
    save.social ||= {};
    return save.social[id] ||= {trust:save.bonds?.[id]??base,respect:30,rivalry:10,closeness:15};
  }
  function peerEvents119(id,other,state=save){
    const seen=[...new Set(state?.visited||[])];return seen.filter(scene=>{if(!DATA.peerEvents119?.[scene])return false;if(scene==='c4_promo'){const recorded=(state?.dialogueLog||[]).filter(x=>x.node===scene);if(recorded.length&&!recorded.some(x=>(x.parts||[]).join(' ').includes('Então fala da Vought')))return false;}return true;}).map(scene=>[scene,DATA.peerEvents119[scene]]).flatMap(([scene,[text,items]])=>items.filter(([a,b])=>(a===id&&b===other)||(b===id&&a===other)).map(([, ,delta])=>({scene,text,delta})));
  }
  function peerScore119(id,r,state=save){let score=r.affinity??50;score=clampSocial(score+(Number(state?.peerChanges?.[id+':'+r.targetId])||0));for(const e of peerEvents119(id,r.targetId,state))score=clampSocial(score+e.delta);return score;}
  function peerScore(id,r){return peerScore119(id,r);}
  function peerLast119(id,r){const events=peerEvents119(id,r.targetId);return events.map(e=>`<div class="peer-event119"><span>${safe(e.text)}</span><b class="${e.delta>0?'positive':'negative'}">${e.delta>0?'+':''}${e.delta}</b></div>`).join('');}
  const socialNames119={trust:'Confiança',respect:'Respeito',rivalry:'Rivalidade',closeness:'Proximidade'};
  function adjustSocial119(id,key,delta,changes=[]){const a=socialFor(id);if(!(key in socialNames119)||!Number.isFinite(delta))return;const from=a[key],v=clampSocial(from+delta);a[key]=v;if(v!==from)changes.push({name:(ALL_CAST.find(c=>c.id===id)?.name||id)+' · '+socialNames119[key],person:id,metric:key,from,to:v,type:'social'});}
  function socialRecent119(id,key){const h=(save?.history||[]).flatMap(h=>h.changes||[]).filter(c=>c.type==='social'&&c.person===id&&c.metric===key).at(-1);return h?`<small class="${h.to>h.from?'positive':'negative'}">Última mudança: ${h.to-h.from>0?'+':''}${h.to-h.from}</small>`:'';}
  function memoryText119(m){const n=SCENES[m.scene];const c=n?.choices?.find(c=>c.label===m.label||c.legacyLabels?.includes(m.label));return c?.memoryText119||m.text119||('Uma conversa em '+(n?.title||'Godolkin')+'.');}
  function memories119(id=null){const records=[],seen=new Set();const add=(m)=>{const people=(m.people||[]).filter(p=>!id||p===id);if(!people.length)return;const text=memoryText119(m);const key=m.scene+'|'+text+'|'+people.slice().sort().join(',');if(seen.has(key))return;seen.add(key);records.push({...m,people,text119:text});};
    // Existing memories and meaningful choices supported by recorded history; no new flags or points.
    for(const m of save?.memories||[])add(m);
    for(const h of save?.history||[]){const n=SCENES[h.from],c=n?.choices?.find(c=>(c.label===h.label||c.legacyLabels?.includes(h.label))&&c.to===h.to)||n?.choices?.find(c=>c.label===h.label||c.legacyLabels?.includes(h.label));if(c?.memoryPeople119?.length&&c.memoryText119)add({scene:h.from,label:h.label,people:c.memoryPeople119,text119:c.memoryText119});}
    const order=new Map((save?.visited||[]).map((k,i)=>[k,i]));return records.sort((a,b)=>(order.get(b.scene)??-1)-(order.get(a.scene)??-1));}
  function discoveries119(id){const v=new Set(save?.visited||[]);return (DATA.discoveries119?.[id]||[]).filter(([scene])=>v.has(scene)).map(([,text])=>`<div class="depth-entry"><p>${safe(text)}</p></div>`).join('');}
  function activityArchive119(id){const v=new Set(save?.visited||[]);return (DATA.archive119?.[id]||[]).filter(a=>v.has(a.scene)).map(a=>`<div class="depth-entry"><b>${safe(a.title)}</b><p>${safe(a.desc)} · ${a.end.some(k=>v.has(k))?'Concluída':'Visitada'}</p></div>`).join('');}
  function relationshipBadge119(npc){return save?.season190?.c4?.relationship?.[npc.id]==='compromisso'?'Relacionamento confirmado':npc.relationshipStatus||'Em descoberta';}
  function advancePeers(to,choice){
    save.peerChanges ||= {}; save.peerEvents ||= [];
    const changes=[...(choice?.peerChanges||[])];
    for(const [a,b,d] of changes){const k=a+':'+b;save.peerChanges[k]=(save.peerChanges[k]||0)+d;}
  }
  // V1.3.2: romance measures the protagonist's explicitly selected interest, not consent or a relationship.
  function romanceScore101(id,state=save){const v=Number(state?.romance?.[id]??0);return Number.isFinite(v)?Math.max(0,Math.min(100,Math.round(v))):0;}
  function romanceStatus101(id){const r=save?.season190?.c4?.relationship?.[id];if(r==='compromisso')return 'Compromisso mútuo registrado';if(r==='amizade')return 'Amizade';const a=save?.season190?.c3?.affective?.[id],response=a?.response;return response==='aberto'?(a.invitation===false?'Convite não confirmado':'Abertura para conversar'):response==='neutro'?'Prefere amizade por enquanto':romanceScore101(id)>0?'Interesse sinalizado · reciprocidade não definida':'Nenhum interesse sinalizado';}
  function romanceMeter101(id){const v=romanceScore101(id);return `<div class="bond romance-sub"><label>♥ Romance</label><div class="meter romance-meter" role="meter" aria-label="Interesse afetivo" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v}"><i style="width:${v}%"></i></div><b>${v}/100</b></div><div class="bond-note101">${safe(romanceStatus101(id))}</div>`;}
  function romanceAvailable(id){const npc=CAST.find(x=>x.id===id);return !!(npc?.romanceable && /^Solteir[oa]/i.test(npc.relationshipStatus||''));}
  function knownStudent(id){
    const v=save?.visited||[], f=save?.flags||{};
    return v.includes('arena_demonstracao') || v.includes('aula_1') || v.includes('festa_7')&&['clara','maya','luka','otavio'].includes(id) || v.includes('festa_2')&&id==='matteo' || v.includes('festa_zoe')&&id==='zoe' || v.includes('almoco_amigos')&&['clara','luka','maya','otavio'].includes(id) || v.includes('almoco_elite')&&['matteo','zoe'].includes(id) || ({clara:f.dorm_f||v.includes('calouros_1')||v.includes('favor_clara'),luka:f.dorm_m||v.includes('calouros_1'),maya:f.dorm_f||v.includes('arcadas_1')||v.includes('maya_tarde'),otavio:f.dorm_m||v.includes('arcadas_1'),matteo:v.includes('elite_1'),zoe:v.includes('elite_1')})[id] || v.includes('pessoal_'+id)||v.includes('cotidiano_'+id);
  }
  function bondRequirement(r){
    if(!save||!knownStudent(r.id))return 'Conheça o estudante primeiro';
    const a=socialFor(r.id), b=save.bonds?.[r.id]??BASE_BONDS[r.id];
    const missing=[]; if(b<r.affinity)missing.push('Afinidade '+r.affinity);if(a.trust<r.trust)missing.push('Confiança '+r.trust);if(a.respect<r.respect)missing.push('Respeito '+r.respect);
    return missing.join(' · ');
  }
  function personalArchive(npc){
    const id=npc.id, req={id,...npc.depth.unlock}, a=socialFor(id), f=save?.flags||{}, v=save?.visited||[];
    const blocked=bondRequirement(req), hub=SCENES[save?.node]?.hub==='afternoon';
    const choices=SCENES[save?.node]?.choices||[];
    const entry=(key,title,unlocked,reason)=>{const i=choices.findIndex(c=>c.to===key), c=choices[i], can=hub&&c&&evaluateChoice(c).visible&&evaluateChoice(c).enabled;return `<div class="depth-entry archive-entry"><b>${v.includes(key)?'✓':unlocked?'◇':'🔒'} ${safe(title)}</b><p>${safe(v.includes(key)?'Conversa já visitada':can?'Disponível agora':unlocked?'Aguarde uma oportunidade na história':reason)}</p>${can?`<button class="secondary" data-map-choice="${i}">Conversar ↗</button>`:''}</div>`;};
    return entry('cotidiano_'+id,'Cotidiano e interesses',!!save&&knownStudent(id),'Conheça o estudante primeiro')+entry('pessoal_'+id,npc.depth.title,!blocked,blocked)+`<div class="depth-entry"><b>🔒 Confidências profundas</b><p>Novas conversas serão reveladas conforme a história avançar.</p></div>`;
  }
  function evaluateChoice(c) {
    if(isC6()&&!c6Allowed(c))return {visible:false};
    if(isC5()&&!c5Allowed(c))return {visible:false};
    if(isC4()){const q=state110();if(c.c4_suspicion!==undefined&&init190().stats.suspeita<c.c4_suspicion)return {visible:false};if(c.c4_maxSuspicion!==undefined&&init190().stats.suspeita>c.c4_maxSuspicion)return {visible:false};if(c.c4_pick&&(q.counts[c.c4_pick]||0)>=C4_LIMIT[c.c4_pick])return {visible:false};if(c.c4_eq&&save.flags[c.c4_eq.key]!==c.c4_eq.value)return {visible:false};if(c.c4_otherTeam&&['horizonte','vertice','prisma','impulso'].includes(save.flags.c2_team))return {visible:false};if(c.c4_top&&!(save.perfil.ranking_campus<=15||init190().stats.publica>=70||init190().stats.vought>=70))return {visible:false};if(c.c4_interest&&(!romanceAvailable(c.c4_interest.id)||q.relationship[c.c4_interest.id]==='amizade'))return {visible:false};if(c.c4_relOffer&&(!romanceAvailable(c.c4_relOffer)||romanceScore101(c.c4_relOffer)<1))return {visible:false};if(c.c4_relationship&&!c4CanDefine(c.c4_relationship))return {visible:false};if(c.c4_friend&&q.relationship[c.c4_friend]==='compromisso')return {visible:false};}

    if(isC3()){const q=state100();if(c.c3_confirmInterest&&(!romanceAvailable(c.c3_confirmInterest)||q.affective[c.c3_confirmInterest]?.response!=='aberto'||q.affective[c.c3_confirmInterest]?.invitation===false||save.flags['c3_confirmed_interest_'+c.c3_confirmInterest]))return {visible:false};if(c.c3_npcInvite&&!(q.affective[c.c3_npcInvite]?.response==='aberto'&&q.affective[c.c3_npcInvite]?.invitation!==false&&socialFor(c.c3_npcInvite).trust>=32))return {visible:false};if(c.c3_pick&&q.counts[c.c3_pick]>=C3_LIMIT[c.c3_pick])return {visible:false};if(c.c3_min&&(q.counts[c.c3_min.key]||0)<c.c3_min.min)return {visible:false};if(c.c3_notFlag&&save.flags[c.c3_notFlag])return {visible:false};if(c.c3_suspicion&&init190().stats.suspeita<c.c3_suspicion)return {visible:false};if(c.c3_maxSuspicion!==undefined&&init190().stats.suspeita>c.c3_maxSuspicion)return {visible:false};if((c.c3_interest||c.c3_casual)&&!romanceAvailable(c.c3_interest||c.c3_casual))return {visible:false};}
    if(c.c200_noDorm&&(save.flags.dorm_m||save.flags.dorm_f||save.flags.dorm_ind))return {visible:false};
    if(isC2()){const q=state199();if(c.c2_free&&q.free>=3)return {visible:false};if(c.c2_specOffer&&(!init190().pe||q.specialization))return {visible:false};if(c.c2_spec&&(!init190().pe||q.specialization))return {visible:false};if(c.c2_level&&init190().level<c.c2_level)return {visible:false};}
    if(inSeason()){const st=init190();if(c.free190&&st.free[c.free190]>=(c.free190==='tue'?2:1))return {visible:false};if(c.requireVital190&&save.recursos.vitalidade<c.requireVital190)return {visible:true,enabled:false,lockText:'Vitalidade insuficiente'};if(c.cost?.vitalidade<0&&save.recursos.vitalidade<-c.cost.vitalidade)return {visible:true,enabled:false,lockText:'Vitalidade insuficiente'};}
    if (c.once && save.visited.includes(c.once)) return {visible:false};
    if (SCENES[save.node]?.hub === 'afternoon' && c.once && afternoonCount() >= (save.flags.favor_aceito ? 2 : 3)) return {visible:false};
    if(SCENES[save.node]?.hub==='party' && c.once && partyCount()>=3)return {visible:false};
    if(c.requireKnown&&!knownStudent(c.requireKnown))return {visible:true,enabled:false,lockText:'Conheça o estudante primeiro'};
    if(c.requireBond){const reason=bondRequirement(c.requireBond);if(reason)return {visible:true,enabled:false,lockText:reason};}
    if(c.romanceTarget && (!romanceAvailable(c.romanceTarget) || (c.c2_interest ? !!save.flags['c2_interest_'+c.romanceTarget] : c.interest190 ? !!save.flags['c1_interest_'+c.romanceTarget] : (save.romance?.[c.romanceTarget]||0)>0))) return {visible:false};
    if(c.lunchPick && ["clara","luka","maya","otavio"].filter(id=>save.visited.includes("almoco_"+id)).length>=2)return {visible:false};
    if(c.requireFlag&&!save.flags[c.requireFlag])return {visible:false};
    if(c.requireTrust&&socialFor(c.requireTrust.id).trust<c.requireTrust.min)return {visible:true,enabled:false,lockText:'Requer confiança '+c.requireTrust.min};
    if (c.requireArq && c.requireArq !== ((isC3()||isC4()||isC5())?save.perfil.arquetipo:(save.perfil.personalidade || save.perfil.arquetipo))) return {visible:false};
    if (c.requireOrigin && c.requireOrigin !== save.perfil.origem) return {visible:false};
    if (c.requireMotive && c.requireMotive !== save.perfil.motivacao) return {visible:false};
    if (c.room && ((save.perfil.pronomes === "ele/dele" && c.room !== "m") || (save.perfil.pronomes === "ela/dela" && c.room !== "f"))) return {visible:false};
    if (c.once && save.visited.includes(c.once)) return {visible:false};
    if (SCENES[save.node]?.hub === "morning" && c.once && morningCount() >= 2) return {visible:false};
    if (SCENES[save.node]?.hub === "afternoon" && c.once && afternoonCount() >= (save.flags.favor_aceito ? 2 : 3)) return {visible:false};
    if (c.requirePower && save.perfil.poder_id !== c.requirePower) {
      return { visible: false };
    }
    if (Array.isArray(c.notPowers) && c.notPowers.includes(save.perfil.poder_id)) {
      return { visible: false };
    }

    if (c.requireTrait && !save.perfil.caracteristicas.includes(c.requireTrait)) {
      return {
        visible: true,
        enabled: false,
        lockText: `Requer Característica: ${getTraitLabel(c.requireTrait)}`
      };
    }

    if (c.requireAttr) {
      const current = save.atributos[c.requireAttr.attr] || 1;
      if (current < c.requireAttr.min) {
        return {
          visible: true,
          enabled: false,
          lockText: `Requer ${getAttrLabel(c.requireAttr.attr)}: ${c.requireAttr.min}`
        };
      }
    }

    return { visible: true, enabled: true };
  }

  function move(to, choice) {
    track198();
    achievementFlash100=[];
    if(choice?.c6_return&&isC6())to=state130().returnHub||'c6_free1';if(choice?.c5_return&&isC5())to=state120().returnHub||'c5_free1';if(choice?.c4_return&&isC4())to=state110().returnHub||'c4_free1';if(choice?.c3_return&&isC3())to=state100().returnHub||"c3_free1";
    if(to==='tarde_6' && save.flags.tablet_concluido) to='tarde_7';
    if (!SCENES[to]) return;
    for(const c of CAST) socialFor(c.id);
    const repeated=!!choice && (save.history||[]).some(h=>h.from===save.node && (h.label===choice.label||choice.legacyLabels?.includes(h.label)));
    if(repeated) choice={...choice,social:{},peerChanges:[],memory:[],silentMemory:[],convictions:{},effects:{...choice.effects,bonds:{},romance:{}}};
    if(choice?.memory && Array.isArray(SCENES[save.node]?.people)) {
      const present=SCENES[save.node].people;
      choice={...choice,memory:choice.memory.filter(id=>present.includes(id))};
    }
    if(choice){
      const n=SCENES[save.node];save.dialogueLog||=[];
      const parts=narrativeParts(n);save.dialogueLog.push({node:n.id,title:n.title,time:c5Time(n),player:save.lastUtterance?.to===n.id?save.lastUtterance:null,parts:[parts.base,...parts.extra,parts.after].filter(Boolean),choice:choice.speech||choice.thought||choice.label,kind:choice.speech?'speech':choice.kind||'action'});
      save.convictions||={};for(const [axis,delta] of Object.entries(choice.convictions||{}))if(AXES.some(a=>a[0]===axis))save.convictions[axis]=Math.max(-20,Math.min(20,(save.convictions[axis]||0)+delta));
      const silent=(choice.silentMemory||[]).filter(id=>n.people?.includes(id));if(silent.length){save.memories||=[];save.memories.push({people:silent,scene:n.id,label:choice.label,silent:true});}
    }
    advancePeers(to,choice);
    const socialChanges119=[];
    for(const [id,stats] of Object.entries(choice?.social||{})){for(const [key,delta] of Object.entries(stats))adjustSocial119(id,key,delta,socialChanges119);}
    for(const [id,delta] of Object.entries(choice?.effects?.bonds||{})){if(choice?.social?.[id])continue;adjustSocial119(id,'closeness',Math.sign(delta),socialChanges119);if(choice?.memory?.includes(id))adjustSocial119(id,'trust',Math.sign(delta),socialChanges119);}

    memoryFlash=[];
    save.memories ||= [];
    if(choice?.memory?.length){ memoryFlash=[...new Set(choice.memory)]; save.memories.push({people:memoryFlash,scene:save.node,label:choice.label}); }
    chainFlash = null;
    rankFlash = null;
    if (!save.romance) save.romance = { ...BASE_ROMANCE };

    if (choice) {
      if (choice.personality) { const points = save.personalidadePontos ||= {[save.perfil.arquetipo]:2}; points[choice.personality]=(points[choice.personality]||0)+1; const current=save.perfil.personalidade||save.perfil.arquetipo; if(points[choice.personality] >= (points[current]||0)+2) save.perfil.personalidade=choice.personality; }
      const oldStages = CHAIN_REACTIONS.map(d => chainStage(d, save.flags));
      const changes = socialChanges119.slice();

      applyResourceChange(choice,to,changes,repeated);

      if (choice.effects) {
        for (const [k, v] of Object.entries(choice.effects.flags || {})) {
          save.flags[k] = v;
        }
        for (const [id, delta] of Object.entries(choice.effects.bonds || {})) {
          const from = save.bonds[id] ?? BASE_BONDS[id] ?? 28;
          const toVal = Math.max(0, Math.min(100, from + delta));
          save.bonds[id] = toVal;
          if (toVal !== from) {
            const name = ALL_CAST.find(x => x.id === id)?.name || id;
            changes.push({ name, from, to: toVal, type: 'bond' });
          }
        }
        for (const [id, delta] of Object.entries(choice.effects.romance || {})) {
          if(!romanceAvailable(id) || choice.romanceTarget!==id) continue;
          const from = save.romance[id] ?? 0;
          const toVal = Math.max(0, Math.min(100, from + (choice.interest190 ? delta : Math.sign(delta))));
          save.romance[id] = toVal;
          if (toVal !== from) {
            const name = CAST.find(x => x.id === id)?.name || id;
            changes.push({ name: `${name} (Interesse sinalizado)`, from, to: toVal, type: 'romance' });
          }
        }
        if (choice.effects.rank) {
          const oldRank = save.perfil.ranking_campus;
          const newRank = Math.max(1, Math.min(100, oldRank + choice.effects.rank));
          save.perfil.ranking_campus = newRank;
          const climbed = oldRank - newRank; // positivo = subiu posições (ex: #48 -> #42 = +6)
          if (climbed !== 0) {
            save.lastRankDelta = climbed;
            rankFlash = { from: oldRank, to: newRank, diff: climbed };
            changes.push({
              name: climbed > 0 ? `Ranking Oficial (▲ +${climbed})` : `Ranking Oficial (▼ ${climbed})`,
              from: `#${oldRank}`,
              to: `#${newRank}`,
              type: 'rank',
              improved: climbed > 0
            });
          }
        }
      }

      apply190(choice,to,repeated,changes);
      save.lastUtterance={to,kind:choice.speech?'speech':choice.kind||'action',text:choice.speech||choice.thought||choice.label};
      save.history.push({
        from: save.node,
        to,
        label: choice.label,
        time: c5Time(SCENES[save.node]),
        importantDecision: decisionInfo(SCENES[save.node],choice),
        changes
      });

      for (let i = 0; i < CHAIN_REACTIONS.length; i++) {
        const after = chainStage(CHAIN_REACTIONS[i], save.flags);
        if (after > oldStages[i]) {
          chainFlash = { title: CHAIN_REACTIONS[i].title, isNew: oldStages[i] === 0 };
          break;
        }
      }
    }

    save.node = to;
    if (!save.visited.includes(to)) save.visited.push(to);
    if(to==='c2_end')snapshot206(false);if(to==='c3_end')snapshot100();if(to==='c4_end')snapshot110();if(to==='c5_end')snapshot120();if(to==='c6_end')snapshot130();syncTrophies100(save,true);
    snapshotAct();
    if(to==='end')recordEnding();
    store();
    screen = 'game';
    drawerOpen = false;
    render();
    window.scrollTo?.(0, 0);
  }

  const LUNCH_REPLIES={"clara": ["Clara: — Justo. Vamos descobrir juntos, então.", "Clara: — Pelo menos você não comprou o discurso de boas-vindas.", "Clara: — É, temos bastante tempo ainda."], "luka": ["Luka: — Finalmente alguém entende minhas prioridades.", "Luka: — Fechado. Biblioteca e café, nessa ordem.", "Luka: — Boa sorte. Se perder faz parte do pacote."], "maya": ["Maya: — Exatamente. Não precisamos ter pressa.", "Maya: — Pode ajudar, desde que a gente aceite mudar de ideia.", "Maya: — Claro. O que achou da comida?"], "otavio": ["Otávio: — Imagina. Almoço é para isso mesmo.", "Otávio: — Normal. Um dia de cada vez.", "Otávio: — Tranquilo. Vamos aproveitar o almoço."]};
  function encounterText(n){
    const v=save.visited||[];
    if(n.id==='almoco_amigos'){
      let extra=[];
      if(save.flags.dorm_m)extra.push('Luka: — Guardei um lugar para nosso colega de quarto.');
      if(save.flags.dorm_f)extra.push('Clara: — Aqui, colega de quarto. A Maya guardou sua cadeira.');
      if(save.phone?.replies?.some(r=>r.id==='otavio1'&&r.kind===0))extra.push('Otávio: — Que bom que você aceitou o convite pelo celular!');
      if(save.phone?.replies?.some(r=>r.id==='otavio1'&&r.kind===2))extra.push('Otávio: — Mudou de ideia sobre almoçar sozinho? Fique à vontade.');
      if(save.flags.salvou_clara)extra.push('Clara: — Ainda estou pensando no que aconteceu na arena. Obrigada pela ajuda.');
      else if(save.flags.hesitou_arena)extra.push('Otávio: — A avaliação foi confusa. Pelo menos agora temos um intervalo.');
      return n.text+'\n\n'+extra.join('\n\n');
    }
    if(n.id==='almoco_clara'&&v.includes('calouros_1'))return 'Clara: — Depois daquela conversa nas escadarias, fiquei curiosa. '+n.text.replace('Clara: — ','');
    if(n.id==='almoco_luka'&&v.includes('dorm_m'))return 'Luka: — Quando voltarmos ao quarto, preciso organizar minhas coisas. '+n.text.replace('Luka: — ','');
    if(n.id==='almoco_maya'&&v.includes('arcadas_1'))return 'Maya: — Lembra da conversa nas arcadas? '+n.text.replace('Maya: — ','');
    if(n.id==='almoco_otavio'&&v.includes('dorm_m'))return 'Otávio: — Espero que tenha gostado do quarto. '+n.text.replace('Otávio: — ','');
    if(n.id==='almoco_elite_fim')return ['Matteo: — Gosto de cozinhar quando ninguém está pedindo fotos.\n\nZoe: — E eu gosto de ter uma tarde livre.','Zoe: — É uma apresentação tanto quanto uma avaliação. Nem todo mundo gosta disso.','Matteo: — Pelo menos a comida não exige entrevista.'][save.flags.almoco_elite_resposta]||n.text;
    if(n.id.startsWith('almoco_resposta_')){const id=n.id.replace('almoco_resposta_','');return LUNCH_REPLIES[id]?.[save.flags['almoco_'+id+'_resposta']]||n.text;}
    if(n.id==='almoco_saida')return (save.flags.almoco_mesa_amigos?'Otávio: — A gente se vê mais tarde.\n\n':save.flags.almoco_mesa_elite?'Zoe: — Até mais. Aproveite o intervalo.\n\n':'')+n.text;
    const known=id=>v.includes('dorm_m')&&['luka','otavio'].includes(id)||v.includes('dorm_f')&&['clara','maya'].includes(id);
    if(n.id==='calouros_1'&&(known('clara')||known('luka'))){return known('luka')?`Luka reconhece você e fecha o caderno. Clara olha de um para o outro.\n\nLuka: — Olha quem saiu do nosso quarto! Clara, esse é {NOME}, meu colega de dormitório.\n\nClara: — Prazer. Espero que ele não tenha te obrigado a ler o regulamento inteiro.\n\nLuka: — Ainda não. Mas o ranking aqui mede audiência, não só habilidade.`:`Clara acena ao reconhecer você do dormitório. Luka fecha o caderno.\n\nClara: — {NOME}! Esse é o Luka, meu amigo.\n\nLuka: — Prazer. Dica de quem leu o regulamento: o ranking aqui mede audiência, não só habilidade.`;}
    if(n.id==='arcadas_1'&&(known('maya')||known('otavio'))){return known('otavio')?`Otávio reconhece você do quarto e oferece uma garrafa de água.\n\nOtávio: — E aí, colega! Essa é a Maya. Ela está contando as câmeras.\n\nMaya: — Sete. Três são da segurança interna, não da Vought+. Prazer, {NOME}.`:`Maya reconhece você do dormitório e faz um aceno. Otávio oferece uma garrafa de água.\n\nMaya: — {NOME}, esse é o Otávio. Estamos observando o movimento.\n\nOtávio: — Prazer! Quer água?\n\nMaya: — Sete câmeras. Três são da segurança interna, não da Vought+.`;}
    return n.text;
  }
  function c5Time(n){if(/^c6_(act_|train_|rest)/.test(n?.id||'')){return ({c6_free1:'S9 · Seg · 14:00',c6_free2:'S9 · Qua · 14:00',c6_free3:'S10 · Ter · 14:00',c6_clubes_terca:'S9 · Ter · 14:00'})[save?.season190?.c6?.returnHub]||n.time;}if(n?.id?.startsWith('c5_duo_'))return ({free1:'S7 · Qua · 14:00',free2:'S7 · Qui · 14:00',free3:'S8 · Qua · 14:00'})[save?.season190?.c5?.returnHub?.replace('c5_','')]||n.time;return n?.time||'';}
  // V1.3.2: family conversations take turns; the introduction reads the confirmed Chapter IV state.
  function familyRank122(){const rank=save.perfil.ranking_campus,level=save.season190?.level||1;return ({
    influente:`Seu pai aponta para o painel.\n\n{PAI}: — Olha lá, teu nome em ${rank}º. Como é ter que lidar com esse ranking todo dia?`,
    comum:`Sua mãe vê o nome no painel e se aproxima.\n\n{MAE}: — Você tá em ${rank}º, né? Como é viver com essa lista aqui o tempo todo?`,
    legado:`Seu pai olha o boletim no folheto da visita.\n\n{PAI}: — Nível ${level}, hein? Como tá sendo aprender a lidar com a sua mutação?`,
    estrela:`Sua mãe reconhece seu nome no telão.\n\n{MAE}: — ${rank}º lugar. Até aqui tem uma lista dessas! Como você tá lidando com isso?`,
    anti:`Seu pai olha o painel de classificação e aponta para seu nome.\n\n{PAI}: — ${rank}º lugar, hein? Não cansa ter que ficar pensando nessa classificação o tempo todo?`,
    confidencial:`A pessoa que cuidou de você consulta o boletim da visita.\n\n{RESPONSAVEL}: — Nível ${level}. Lembro de quando a gente nem sabia dar nome pra sua mutação. Como tá sendo aprender a lidar com ela?`
  })[save.perfil.origem]||'';}
  function familyContract122(){const o=save.perfil.origem, speaker=({influente:'{PAI}',comum:'{MAE}',legado:'{PAI}',estrela:'{MAE}',anti:'{PAI}',confidencial:'{RESPONSAVEL}'})[o]||'{RESPONSAVEL}';const topic=({nenhum:'Você resolveu não aceitar aquelas propostas, né?',hero:'E aquele convite pra desenvolver sua carreira como super?',tech:'E a proposta do pessoal da pesquisa?',creative:'E aquele convite do estúdio?'})[save.flags.c4_contract];return (o==='confidencial'?'Vocês caminham mais um pouco.':'Vocês passam pelo mural de oportunidades e diminuem o passo.')+'\n\n'+speaker+': — '+(topic?topic+' Como você tá se sentindo com essa decisão?':'E os planos pra depois das aulas, já pensou no que gostaria de fazer?');}
  // V1.3.2: show the introductions and their answers, rather than a report about them.
  function familyIntro122(fallback){
    const ids=C4_IDS.filter(id=>save.season190?.c4?.relationship?.[id]==='compromisso');
    const guardian=save.perfil.origem==='confidencial';
    const greet=guardian?'':'Mãe, pai, ';
    if(ids.length!==1){
      const lines=fallback.split('\n\n');
      lines.splice(1,0,'VOCÊ: — '+greet+(guardian?'Estes':'estes')+' são Maya e Otávio. A gente se conheceu nos primeiros dias de aula.');
      return lines.join('\n\n');
    }
    const entries={
      clara:{arrival:'Clara chega com Otávio, que carrega o programa das apresentações.',intro:'esta é a Clara, de quem falei por telefone. O Otávio também estuda com a gente.',hello:'Clara: — Oi, gente! Prazer. Finalmente consegui achar vocês no meio dessa multidão.',recognition:'Ah, Clara! Que bom finalmente te conhecer.',reply:'Otávio: — Eu achei que a gente ia passar a manhã inteira procurando vocês.',question:'E vocês também vão apresentar alguma coisa hoje?',answer:'Clara: — Eu vou tocar mais tarde. O Otávio tá ajudando a organizar os horários.',friend:'Otávio: — Se quiserem ver, o palco fica perto do jardim.',end:'Vocês conferem o horário da apresentação no programa. A visita faz uma pausa perto do mural de atividades.'},
      luka:{arrival:'Luka e Maya aparecem perto da entrada da biblioteca, com um mapa aberto.',intro:'este é o Luka, de quem falei por telefone. E esta é a Maya, que faz algumas aulas com a gente.',hello:'Luka: — Oi! Prazer. A Maya acabou de descobrir que esse mapa tá errado.',recognition:'Ah, você é o Luka! Já ouvi falar de você.',reply:'Maya: — Tem uma sala de estudos inteira que não aparece aqui.',question:'Vocês já sabem andar por tudo isso sem se perder?',answer:'Luka: — Quase. No começo eu entrava no prédio errado direto. Agora até sei onde fica a quadra de vôlei.',friend:'Maya: — Por ali dá pra voltar pro pátio sem ter que atravessar a biblioteca de novo.',end:'Maya aponta a saída no mapa. A visita faz uma pausa perto do mural de atividades.'},
      maya:{arrival:'Maya se aproxima com Otávio e guarda na bolsa o marcador do livro que acabou de devolver.',intro:'esta é a Maya, de quem falei por telefone. E este é o Otávio, do pessoal do cinema.',hello:'Maya: — Oi! Prazer em conhecer vocês. Desculpa a demora, tinha uma fila enorme pra devolver livro.',recognition:'Então esta é a Maya! Que prazer conhecer você pessoalmente.',reply:'Otávio: — Acho que nunca vi tanta gente naquela biblioteca.',question:'Tem alguma atividade de leitura pra quem veio visitar?',answer:'Maya: — Tem sim! Montaram uma mesa com os textos dos alunos aqui do lado.',friend:'Otávio: — E não precisa de inscrição. Eu passei lá mais cedo.',end:'Maya aponta a entrada da exposição. A visita faz uma pausa perto do mural de atividades.'},
      otavio:{arrival:'Otávio chega com Maya, carregando o programa da mostra de cinema.',intro:'este é o Otávio, de quem falei por telefone. E esta é a Maya.',hello:'Otávio: — Oi! Prazer em conhecer vocês. Hoje até consegui chegar sem ter que correr pra uma apresentação.',recognition:'Ah, então você é o Otávio! Finalmente.',reply:'Maya: — Milagre. Normalmente ele tá procurando alguma coisa que esqueceu na sala de edição.',question:'E o que vocês estão mostrando lá no cinema hoje?',answer:'Otávio: — Tem umas animações feitas pelos alunos. Uma delas levou meses pra ficar pronta.',friend:'Maya: — Se vocês tiverem tempo depois do almoço, vale a pena passar lá.',end:'Otávio entrega um programa da mostra. A visita faz uma pausa perto do mural de atividades.'}
    };
    const a=entries[ids[0]];if(!a)return fallback;
    const greeting=guardian?'{RESPONSAVEL}':'{MAE}',ask=guardian?'{RESPONSAVEL}':'{PAI}';
    const look=guardian?'A pessoa que veio visitar você sorri ao ouvir o nome.':'Sua mãe olha de lado para seu pai. Ele sorri e ajeita o folheto que está segurando.';
    return [a.arrival,'VOCÊ: — '+greet+(guardian?a.intro[0].toUpperCase()+a.intro.slice(1):a.intro),a.hello,look,greeting+': — '+a.recognition,a.reply,ask+': — '+a.question,a.answer,a.friend,greeting+': — Ah, ótimo! Vamos tentar passar lá.',a.end].join('\n\n');
  }
  function narrativeParts(n){
    let base=n.text?encounterText(n):'';if(n.c5_confidePerson&&save.flags['c5_attend_'+n.c5_confidePerson]===false){base=base.split('\n').filter(line=>!line.trim()||/^([^:]{2,28}):\s*—/.test(line)).join('\n').trim();if(n.id==='c5_confide_'+n.c5_confidePerson)base='Você inicia uma chamada de voz com '+c4Name(n.c5_confidePerson)+'.\n\n'+base;if(!base)base='A conversa por telefone continua.';}if(n.id==='c6_family_talk'&&save.perfil.origem==='confidencial')base=base.replaceAll('{MAE}','{RESPONSAVEL}');if(n.c6_caldwell_context){const st=init190();base+='\n\nCaldwell: — Seu nome aparece na posição '+save.perfil.ranking_campus+' do ranking. E o nível '+st.level+' de domínio foi registrado pela equipe acadêmica. Quero entender o que a classificação não consegue mostrar.';}if(n.familyRank122)base+='\n\n'+familyRank122();if(n.familyContract122)base+='\n\n'+familyContract122();if(n.familyIntro122)base=familyIntro122(base);if(n.c6_support_summary&&c6Partner(n.c6_support_summary))base+='\n\n'+({clara:save.flags.c6_clara_late?'A revelação abalou também a confiança entre o casal. Clara ainda precisa de tempo para decidir como lidar com o silêncio anterior.':'O vínculo do casal permanece, embora Clara precise de espaço para lidar com a revelação.',luka:'O vínculo estabelecido na gala permanece. A semana deixou claro que Luka precisa de tempo para organizar as dúvidas, sem transformar a relação em mais uma cobrança.',maya:'O relacionamento permanece sem uma decisão definitiva. A quebra de confiança exige tempo e respeito aos limites de ambos.',otavio:'O casal mantém o vínculo estabelecido na gala, enquanto Otávio procura respostas sobre seu passado sem abrir mão das escolhas que faz no presente.'}[n.c6_support_summary]||'');return {base,extra:(n.dynamic||[]).filter(d=>(!d.notFlag||!save.flags[d.notFlag])&&((d.equals&&save.flags[d.equals.key]===d.equals.value)||(d.flag&&save.flags[d.flag])||(d.origin&&d.origin===save.perfil.origem)||(d.motive&&d.motive===save.perfil.motivacao)||(d.arq&&d.arq===(save.perfil.personalidade||save.perfil.arquetipo))||(Array.isArray(d.visitedAny)&&d.visitedAny.some(id=>save.visited?.includes(id))))).map(d=>d.text),after:n.textAfterDynamic||''};
  }
  function progress200(){const v=save.visited||[];const marks=[['c2_start',2],['c2_breakfast',10],['c2_records',15],['c2_rules',20],['c2_teams',25],['c2_sloane',30],['c2_hart',39],['c2_review_result',45],['c2_archive',49],['c2_media',55],['c2_shared_lunch',59],['c2_free',63],['c2_friday',76],['c2_individual',80],['c2_collective',84],['c2_round1',87],['c2_round2',88],['c2_round3',89],['c2_round4',90],['c2_round5',91],['c2_incident',93],['c2_results',95],['c2_nicolas',98],['c2_invite',99]];let pct=2;for(const [id,n] of marks)if(v.includes(id))pct=n;if(pct===63)pct+=Math.min(3,state199().free)*4;return pct;}
  function game() {
    if (!save) { menu(); return; }
    screen = 'game';
    normalizeResources(save);
    if(save.node==='c6_end'){end130();return;}if(save.node==='c5_end'){recapTab198='overview';end120();return;}if(save.node==='c4_end'){recapTab198='overview';end110();return;}if(save.node==='c3_end'){recapTab198='overview';end100();return;}if(save.node==='c1_end'){recapTab198='overview';chapterEnd190();return;}if(save.node==='c2_end'){recapTab198='overview';end199();return;}
    const n = SCENES[save.node];
    if (!n) { menu(); return; }
    if(familyRequired121()){familyForm121();return;}
    if(checkpointScene112(save.node)&&!save.checkpoints?.[save.node]){snapshotAct();store();}

    const firstName = getFirstName(save.perfil.nome);
    const podObj = PODERES.find(p => p.id === save.perfil.poder_id);
    const visibleChoices = (n.choices || [])
      .map((c, idx) => ({ c, idx, evalRes: evaluateChoice(c) }))
      .filter(x => x.evalRes.visible);

    const utterance=save.lastUtterance?.to===n.id ? save.lastUtterance : null;
    const legacyInterest=/^c2_act_(clara|luka|maya|otavio)_interest(?:_alt)?$/.exec(n.id);
    const restoredInterestSpeech=legacyInterest && utterance?.kind!=='speech' ? SCENES['c2_act_'+legacyInterest[1]+'_choice']?.choices.find(c=>c.to===n.id)?.speech : null;
    const prev=save.history?.at(-1);const restored100Speech=(isC3()||isC4())&&utterance?.kind!=='speech'&&prev?.to===n.id?SCENES[prev.from]?.choices.find(c=>c.to===n.id&&(c.label===prev.label||c.legacyLabels?.includes(prev.label)))?.speech:null;
    const displayUtterance=(restoredInterestSpeech||restored100Speech)?{kind:'speech',text:restoredInterestSpeech||restored100Speech}:utterance;
    const playerLine=displayUtterance&&displayUtterance.kind==='speech'?`<div class="line spoken protagonist-line"><strong>${safe(firstName.toUpperCase())} · VOCÊ</strong><span>— ${safe(displayUtterance.text)}</span></div>`:displayUtterance&&displayUtterance.kind==='thought'?`<div class="player-thought"><b>Pensamento</b><p>${safe(displayUtterance.text)}</p></div>`:'';
    const parts=narrativeParts(n);
    const baseTextHtml=formatNarrative(parts.base);
    const extraTextHtml=parts.extra.map(formatNarrative).join('');
    const afterDynamicHtml=formatNarrative(parts.after)+(n.id==='end'?epilogueHtml(recordEnding()):'');
    if(n.id==='end')store();

    const choicesHtml = visibleChoices.length
      ? `<div class="choices">${visibleChoices.map(({ c, idx, evalRes }, i) => {
          if (!evalRes.enabled) {
            return `<button class="choice locked-spoiler-free" disabled>
              <span class="choice-num">${String(i + 1).padStart(2, '0')}</span>
              <span class="locked-req-label">[${safe(evalRes.lockText)}]</span>
              <span class="choice-arrow">🔒</span>
            </button>`;
          }

          let labelText = c.label;
          let badge = '';
          if(c.c5_interest){badge='<span class="choice-tag romance">♥ INTERESSE</span>';} else if (c.c3_casual) {
            labelText = labelText.replace(/^\[Flerte\]\s*/i, '');
            badge = '<span class="choice-tag romance">♥ INTERESSE</span>';
          } else if (labelText.startsWith('[Flerte]')) {
            labelText = labelText.replace(/^\[Flerte\]\s*/i, '');
            badge = '<span class="choice-tag flirt">♥ FLERTE</span>';
          } else if (labelText.startsWith('[Interesse]')) {
            labelText = labelText.replace(/^\[Interesse\]\s*/i, '');
            badge = '<span class="choice-tag romance">♥ OPCIONAL</span>';
          } else if (c.requireArq) {
            badge = '<span class="choice-tag trait">ARQUÉTIPO</span>';
          } else if (c.requireMotive || c.requireOrigin) {
            badge = '<span class="choice-tag trait">HISTÓRICO</span>';
          } else if (c.requirePower) {
            badge = '<span class="choice-tag power">PODER</span>';
          } else if (c.requireTrait) {
            badge = '<span class="choice-tag trait">CARACTERÍSTICA</span>';
          } else if (c.requireAttr) {
            badge = '<span class="choice-tag">ATRIBUTO</span>';
          }

          return `<button class="choice" data-choice-idx="${idx}">
            <span class="choice-num">${String(i + 1).padStart(2, '0')}</span>
            <span>${badge}${safe(labelText)}${isC2()&&c.c2_score&&c.cost?`<small class="arena199-cost">${c.cost.vitalidade?`${c.cost.vitalidade>0?'+':''}${c.cost.vitalidade} VIT`:""} ${c.cost.estresse?`${c.cost.estresse>0?'+':''}${c.cost.estresse} EST`:""}</small>`:""}</span>
            <span class="choice-arrow">↗</span>
          </button>`;
        }).join('')}</div>`
      : `<div class="button-row"><button class="primary" data-action="end">VER RESULTADO DO PRÓLOGO <span>›</span></button></div>`;

    const hub = n.c6_hub?`<div class="explore-status">${Math.max(0,2-(state130().counts[n.c6_hub]||0))} de 2 atividades disponíveis</div>`:n.c5_hub?`<div class="explore-status">${Math.max(0,C5_LIMIT[n.c5_hub]-(state120().counts[n.c5_hub]||0))} atividades disponíveis</div>`:n.c4_hub?`<div class="explore-status">${Math.max(0,C4_LIMIT[n.c4_hub]-(state110().counts[n.c4_hub]||0))} atividades disponíveis</div>`:n.c3_hub?`<div class="explore-status">${Math.max(0,C3_LIMIT[n.c3_hub]-(state100().counts[n.c3_hub]||0))} atividades disponíveis</div>`:n.freeHub190?`<div class="explore-status">Atividades disponíveis: ${Math.max(0,n.limit190-init190().free[n.freeHub190])} · ${n.freeHub190==='tue'?'Terça-feira':'Sexta-feira'}</div>`: n.id==='almoco_escolher' ? `<div class="explore-status">Conversas disponíveis: ${Math.max(0,2-['clara','luka','maya','otavio'].filter(id=>save.visited.includes('almoco_'+id)).length)}</div>` : n.hub==='party'?`<div class="explore-status">Encontros disponíveis: ${Math.max(0,3-partyCount())} / 3 · A reunião será às 23:50.</div>`: n.hub ? `<div class="explore-status">${n.hub==='morning'?`Encontros disponíveis: ${Math.max(0,2-morningCount())}`:`Atividades disponíveis: ${Math.max(0,(save.flags.favor_aceito?2:3)-afternoonCount())}`} · <button data-action="map">Abrir mapa ↗</button></div>` : "";
    const pct = isC6()?progress130():isC5()?progress120():isC4()?progress110():isC3()?progress100():isC2()?progress200():isC1()?Math.min(99,Math.round(save.visited.filter(k=>k.startsWith('c1_')).length/55*100)): save.node === 'end' ? 100 : save.visited.includes('festa_1')?85:save.visited.includes('tarde_6')?75:save.visited.includes('aula_1')?60:save.visited.includes('tarde_5')?48:save.visited.includes('arena_1')?35:save.visited.includes('chegada_campus')?22:10;

    layout(`<main class="play-view">
      <div class="play-content">
        <div class="hud-bar">
          <div class="hud-player">
            <span>${safe(firstName)}</span>
            <button type="button" class="hud-rank-btn" data-action="ranking" title="Abrir Ranking Oficial (#1–#100)">RANK #${save.perfil.ranking_campus} ↗</button>
            <span class="fine">(${safe(podObj ? podObj.nome.split(' ')[0] : '')})</span>
          </div>
          ${phoneReady()?`<button class="map-icon" data-action="phone">▣ CELULAR ${unreadPhone()||""}</button>`:""}<button class="map-icon" data-action="map" aria-label="Mapa de Godolkin">▧ MAPA</button>
          <div class="hud-meters">
            <span class="hud-hp">VITALIDADE: ${save.recursos.vitalidade}%</span>
            <span class="hud-stress">ESTRESSE: ${save.recursos.estresse}%</span>
            
          </div>
        </div>

        <div class="story-meta">
          <div>
            <div class="kicker">${isC6()?'CAPÍTULO VI':isC5()?'CAPÍTULO V':isC4()?'CAPÍTULO IV':isC3()?'CAPÍTULO III':isC2()?'CAPÍTULO II':isC1()?'CAPÍTULO I':'PRÓLOGO'} · ${safe(firstName.toUpperCase())}</div>
            <h2>${safe(n.title)}</h2>
            <p>${safe(n.stage)} • ${safe(c5Time(n))}</p>
          </div>
        </div>

        <section class="story-window${isC6()&&n.id.startsWith('c6_echo_')?' c6-echo':''}">
          <div class="story-scroll">${playerLine}${baseTextHtml}${extraTextHtml}${afterDynamicHtml}</div>
          ${resourceFeedback()}${affinityFeedback()}${isC2()?arena199(n)+(n.round205?roundBoard205(n):''):''}${hub}${choicesHtml}
          <div class="story-bottom">
            <button data-action="dialogues">HISTÓRICO ↗</button><button data-action="reading">LEITURA ↗</button>
            <span>◉ Slot ${slot} · <button data-action="ranking">RANKING #1–#100</button></span>
            <button data-action="journal">DIÁRIO &amp; VÍNCULOS ↗</button>
          </div>
        </section>

        <div class="progress-track"><i style="width:${pct}%"></i></div>
        <div class="progress-caption">
          <span>CAMPUS GODOLKIN · CALOURO (1º ANO)</span>
          <span>${save.visited.length} cenas jogadas</span>
        </div>
      </div>
    </main>`);
  }


  const morningCount=()=>['calouros_1','elite_1','arcadas_1','favor_clara','biblioteca_m'].filter(k=>save.visited.includes(k)).length;
  const afternoonCount=()=>['clara_retorno','maya_tarde','dorm_tarde','grupo_conversa',...CAST.flatMap(c=>['pessoal_'+c.id,'cotidiano_'+c.id])].filter(k=>save.visited.includes(k)).length;
  const MAP_PLACES=[['gate','Portões / recepção',50,91],['male','Dormitório masculino',16,70],['female','Dormitório feminino',83,70],['single','Alojamento individual',50,76],['patio','Pátio central',50,51],['stairs','Escadarias',17,48],['library','Biblioteca',16,25],['arcade','Arcadas',83,47],['vip','Área VIP',83,25],['arena','Pavilhão B / arena',50,27],['office','Reitoria',50,9],['food','Refeitório',16,9],['tower','Torre Norte',83,9]];
  const scenePlace=k=>(/^c[126]_/.test(k))&&SCENES[k]?.stage==='DORMITÓRIO'?(save.flags.dorm_m?'male':save.flags.dorm_f?'female':'single'):SCENES[k]?.place|| (/^dorm_(pre|pos)/.test(k)?(save.flags.dorm_m?'male':save.flags.dorm_f?'female':'single'):k==='end'?(save.flags.dorm_m?'male':save.flags.dorm_f?'female':'single'):k==='chegada_campus'||k==='dorm_escolha'?'gate':k==='dorm_m'?'male':k==='dorm_f'?'female':k==='dorm_ind'?'single':k==='dorm_tarde'||k==='tarde_7'?(save.flags.dorm_m?'male':save.flags.dorm_f?'female':'single'):k.startsWith('calouros')||k==='favor_clara'?'stairs':k.startsWith('elite')?'vip':k.startsWith('arcadas')?'arcade':k.startsWith('arena')?'arena':k==='biblioteca_m'||k==='maya_tarde'?'library':/^tarde_[234]$/.test(k)?'office':/^tarde_[56]$/.test(k)?'food':k.startsWith('festa')||k==='end'?'tower':k.startsWith('explorar')||k==='clara_retorno'||k==='tarde_1'?'patio':null);
  function campusPositions(){
    const k=save.node, here=scenePlace(k); if(!here)return {};
    if(inSeason()){const pos={};for(const id of SCENES[k]?.people||[])if(ALL_CAST.some(c=>c.id===id))pos[id]=here;return {...pos,player:here};}
    let pos={clara:'stairs',luka:'stairs',maya:'arcade',otavio:'arcade',matteo:'vip',zoe:'vip'};
    if(k==='dorm_m')Object.assign(pos,{luka:'male',otavio:'male'});
    if(k==='dorm_f')Object.assign(pos,{clara:'female',maya:'female'});
    if(k.startsWith('arena'))Object.keys(pos).forEach(id=>pos[id]='arena');
    if(k.startsWith('tarde')||k==='explorar_tarde'||k==='maya_tarde'||k==='clara_retorno'||k==='dorm_tarde')pos={clara:'patio',maya:'library',luka:'male',otavio:'male',matteo:'vip',zoe:'vip'};
    if(k==='tarde_5'||k.startsWith('almoco_'))Object.keys(pos).forEach(id=>pos[id]='food');
    if(k==='dorm_tarde'||k==='tarde_7'||/^dorm_(pre|pos)/.test(k)||k==='end')Object.assign(pos,{clara:'female',maya:'female',luka:'male',otavio:'male'});
    if(here==='tower')Object.keys(pos).forEach(id=>pos[id]='tower');
    if(k==='explorar_tarde')for(const c of CAST)pos[c.id]=c.depth.routine.afternoon;
    if(k==='explorar_manha')for(const c of CAST)pos[c.id]=c.depth.routine.morning;
    if(k==='grupo_conversa')Object.assign(pos,{clara:'stairs',matteo:'stairs'});
    for(const id of SCENES[k]?.people||[])pos[id]=here;
    return {...pos,player:here};
  }
  const MAP_COLORS={player:'#e9ba24',clara:'#bc657d',luka:'#6089bd',maya:'#a28ac7',otavio:'#6da48a',matteo:'#bd7055',zoe:'#e3dfd0'};
  let mapZoom=1;
  function mapArt(){
    const paths='M450 680V65 M145 65V535 M747 65V535 M145 190H747 M145 355H747 M145 535H747 M145 65H747';
    const building=(x,y,w,h,roof,style)=>{const dx=17,dy=12, top=y-h/2, left=x-w/2;let windows='';for(let i=0;i<Math.floor(w/20);i++){const xx=left+8+i*20;windows+=`<rect x="${xx}" y="${y+dy-5}" width="7" height="12" rx="1" fill="#4e5049" stroke="#e4d6b4" stroke-width="1"/>`;}
      return `<g stroke="#575744" stroke-width="1.2"><path d="M${left} ${top}l${w} 0 ${dx} ${dy} -${w} 0z" fill="#e1c7a2"/><path d="M${left} ${top}v${h+16}l${w} 0v-${h+16}z" fill="#b78c6c"/><path d="M${left+w} ${top}l${dx} ${dy}v${h+16}l-${dx} -${dy}z" fill="#8d6c54"/><path d="M${left-5} ${top+2}l${w+10} 0 -12 -${h*.36} -${w-14} 0z" fill="${roof}"/><path d="M${left-5} ${top+2}l${w+10} 0 ${dx} ${dy} -${w+10} 0z" fill="${roof}"/><path d="M${left+3} ${top+5}h${w-6}" stroke="#e4d6b4" opacity=".6"/>${windows}<rect x="${x-7}" y="${y+7}" width="14" height="18" rx="3" fill="#50473b"/>${style==='tower'?`<path d="M${x-21} ${top-10}v-42h42v42z" fill="#b69a7b"/><path d="M${x-25} ${top-52}l25 -25 25 25z" fill="#6b7064"/><circle cx="${x}" cy="${top-34}" r="7" fill="#f4e4c4"/>`:''}</g>`;};
    let trees=''; for(let i=0;i<92;i++){const x=35+(i*137%830), y=32+(i*97%680); if(MAP_PLACES.some(p=>Math.abs(x-p[2]*9)<82&&Math.abs(y-p[3]*7.5)<47)||Math.abs(x-450)<28||Math.abs(x-145)<24||Math.abs(x-747)<24||[65,190,355,535].some(v=>Math.abs(y-v)<23))continue; trees+=`<g><ellipse cx="${x+5}" cy="${y+6}" rx="13" ry="8" fill="#314b30" opacity=".3"/><path d="M${x} ${y+7}v-11" stroke="#77583d" stroke-width="3"/><circle cx="${x}" cy="${y-4}" r="10" fill="${['#506b3e','#6c8350','#8b9b59'][i%3]}" stroke="#465c39"/><circle cx="${x-4}" cy="${y-8}" r="5" fill="#a2ad72" opacity=".7"/></g>`;}
    return `<svg class="map-art" viewBox="0 0 900 750" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="lawn17" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 12l22 -5 M8 22l14 -4" stroke="#718357" stroke-width=".6" opacity=".28"/></pattern></defs><rect width="900" height="750" fill="#b6c08b"/><rect x="15" y="15" width="870" height="720" rx="15" fill="url(#lawn17)" stroke="#687c50" stroke-width="2"/><path d="${paths}" stroke="#8c8464" stroke-width="23" fill="none" stroke-linecap="round"/><path d="${paths}" stroke="#ded3ae" stroke-width="17" fill="none" stroke-linecap="round"/>${trees}<g fill="#d0b58a" stroke="#a39970"><rect x="375" y="340" width="150" height="84" rx="6"/><circle cx="450" cy="385" r="23" fill="#9bafa7"/><circle cx="450" cy="385" r="12" fill="#cddcd2"/></g><g stroke="#f4edcf" fill="#93a56c"><rect x="225" y="430" width="105" height="58" rx="4"/><path d="M277 430v58 M225 459h105"/><rect x="575" y="430" width="105" height="58" rx="4"/><path d="M627 430v58"/></g>${MAP_PLACES.filter(p=>!['patio','stairs','arcade','gate'].includes(p[0])).map(([id,label,x,y],i)=>building(x*9,y*7.5+(id==='tower'?23:-10),id==='arena'?136:id==='tower'?92:118,id==='arena'?42:34,['#865c48','#777e73','#986a52'][i%3],id==='tower'?'tower':'')).join('')}<g stroke="#827454" fill="#d7c6a0"><path d="M93 338h120v25H93z"/><path d="M94 345h118m-118 7h118m-118 7h118"/><path d="M690 337h120v35H690z"/><path d="M690 337v35m30 -35v35m30 -35v35m30 -35v35m30 -35v35" stroke-width="4"/><path d="M410 660h80v40h-80z"/><path d="M418 660v40m64 -40v40" stroke-width="5"/></g><g fill="#354b37" font-family="Georgia" font-size="13"><text x="24" y="721">CAMPUS GODOLKIN • CARTOGRAFIA</text><text x="855" y="27" text-anchor="middle">N ↑</text></g></svg>`;
  }
  function mapView(){
    if(!save){menu();return;} screen='map';drawerOpen=false;
    const positions=campusPositions(), selected=MAP_PLACES.find(p=>p[0]===mapSelected), names=id=>id==='player'?getFirstName(save.perfil.nome)+' (você)':getFirstName(ALL_CAST.find(x=>x.id===id)?.name||id);
    const choices=SCENES[save.node]?.choices||[];
    const access=selected&&(SCENES[save.node]?.hub||SCENES[save.node]?.freeHub190)?choices.map((c,i)=>({c,i})).filter(({c})=>scenePlace(c.to)===selected[0]&&evaluateChoice(c).visible&&evaluateChoice(c).enabled):[];
    const scroll=document.querySelector('.map-viewport'); const oldX=scroll?.scrollLeft||0,oldY=scroll?.scrollTop||0;
    layout(`<main class="play-view"><div class="play-content"><div class="kicker">GODOLKIN // GUIA DO CAMPUS</div><h2>Mapa da universidade</h2><p class="fine">${safe(SCENES[save.node]?.time)} · Localização narrativa do grupo. Toque em um prédio.</p><div class="map-tools"><button data-map-zoom="-1" aria-label="Diminuir zoom">−</button><span>${Math.round(mapZoom*100)}% · Arraste para navegar</span><button data-map-zoom="1" aria-label="Aumentar zoom">+</button></div><div class="map-viewport"><div class="campus-map campus-illustrated ${scenePlace(save.node)==='tower'?'map-night':SCENES[save.node]?.hub==='afternoon'?'map-afternoon':''}" style="width:${mapZoom*100}%;height:${Math.round(mapZoom*540)}px">${mapArt()}${MAP_PLACES.map(([id,label,x,y])=>{const people=Object.keys(positions).filter(k=>positions[k]===id);return `<button class="campus-pin ${people.includes('player')?'here':''} ${mapSelected===id?'selected':''}" data-map-pin="${id}" style="left:${x}%;top:${y}%"><span>${safe(label)}</span><small>${people.map(k=>`<i class="map-avatar" style="--pin-color:${MAP_COLORS[k]||'#a7abb4'}" title="${safe(names(k))}">${safe(k==='player'?'P':k==='matteo'?'Mt':k==='maya'?'My':names(k).slice(0,1))}</i>`).join('')||'◇'}</small></button>`}).join('')}</div></div><section class="map-detail"><h3>${selected?safe(selected[1]):'Onde está o grupo?'}</h3>${(selected?Object.entries(positions).filter(([k,v])=>v===selected[0]):Object.entries(positions)).map(([k,v])=>`<div class="map-person"><b><i class="map-avatar" style="--pin-color:${MAP_COLORS[k]||'#a7abb4'}">${safe(k==='player'?'P':k==='matteo'?'Mt':k==='maya'?'My':names(k).slice(0,1))}</i> ${safe(names(k))}</b><span>${safe(MAP_PLACES.find(p=>p[0]===v)?.[1])}</span></div>`).join('')||'<p>Nenhuma localização conhecida neste ponto da história.</p>'}${access.map(({c,i})=>`<button class="choice" data-map-choice="${i}">${safe(c.label)} ↗</button>`).join('')}${selected&&!access.length?'<p class="fine">Deslocamento disponível apenas nos intervalos e destinos liberados.</p>':''}</section><button class="primary" data-action="resume">← VOLTAR À HISTÓRIA</button></div></main>`);
    const viewport=document.querySelector('.map-viewport');if(viewport){viewport.scrollLeft=oldX;viewport.scrollTop=oldY;}
  }

  function rankingView() {
    if (!save) enter();
    screen = 'ranking';
    drawerOpen = false;
    const fullList = buildFullRankingList();
    const playerPos = save ? save.perfil.ranking_campus : 48;
    const playerDelta = save ? (save.lastRankDelta || 0) : 0;

    let filtered = fullList;
    if (rankingFilter === 'top10') {
      filtered = fullList.filter(r => r.pos <= 10);
    } else if (rankingFilter === 'near') {
      filtered = fullList.filter(r => Math.abs(r.pos - playerPos) <= 8);
    } else if (rankingFilter === 'freshmen') {
      filtered = fullList.filter(r => r.year.includes('1º Ano') || r.isPlayer);
    }

    layout(`<main class="panel-view">
      <div class="panel">
        <div class="kicker">PAINEL OFICIAL VOUGHT+ // CLASSIFICAÇÃO</div>
        <h1>Ranking Oficial (#1 – #100)</h1>
        <p class="fine">A classificação oficial dos 100 melhores estudantes da Universidade Godolkin. Nos capítulos, a classificação é atualizada no fechamento semanal. As posições dos colegas também podem mudar.</p>

        <div class="rank-hero-card">
          <div>
            <span class="kicker">SUA POSIÇÃO ATUAL</span>
            <div class="rank-hero-num">#${playerPos} <small>/ 100</small></div>
            <span class="opt-badge">${safe(getRankTier(playerPos))}</span>
          </div>
          <div class="rank-hero-meta">
            <strong>${safe(save ? save.perfil.nome : 'Calouro Não Matriculado')}</strong>
            <span>${save ? `1º Ano (Calouro) · ${safe(PODERES.find(p => p.id === save.perfil.poder_id)?.nome.split(' (')[0] || '')}` : 'Inicie uma partida para entrar no placar'}</span>
            ${playerDelta !== 0
              ? `<em class="rank-delta-pill ${playerDelta > 0 ? 'up' : 'down'}">${playerDelta > 0 ? `▲ Subiu ${playerDelta} posição(ões) recentemente` : `▼ Caiu ${Math.abs(playerDelta)} posição(ões) recentemente`}</em>`
              : `<em class="rank-delta-pill neutral">— Posição inicial do semestre</em>`}
          </div>
        </div>

        <div class="rank-filters">
          <button type="button" class="filter-chip ${rankingFilter === 'all' ? 'active' : ''}" data-rank-filter="all">TODOS (#1–#100)</button>
          <button type="button" class="filter-chip ${rankingFilter === 'top10' ? 'active' : ''}" data-rank-filter="top10">TOP 10 · ELITE</button>
          <button type="button" class="filter-chip ${rankingFilter === 'near' ? 'active' : ''}" data-rank-filter="near">PERTO DE VOCÊ (#${Math.max(1, playerPos - 8)}–#${Math.min(100, playerPos + 8)})</button>
          <button type="button" class="filter-chip ${rankingFilter === 'freshmen' ? 'active' : ''}" data-rank-filter="freshmen">CALOUROS (1º ANO)</button>
        </div>

        <div class="ranking-table-wrap">
          <table class="ranking-table">
            <thead>
              <tr>
                <th>POS</th>
                <th>ESTUDANTE</th>
                <th>ANO</th>
                <th>PODER / STATUS</th>
                <th>FAIXA</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(row => {
                const rowCls = row.isPlayer ? 'is-player' : row.castId ? 'is-cast' : row.missing ? 'is-missing' : '';
                const deltaTag = row.delta !== 0 && !row.missing
                  ? `<span class="row-delta ${row.delta > 0 ? 'up' : 'down'}">${row.delta > 0 ? `▲ +${row.delta}` : `▼ ${row.delta}`}</span>`
                  : '';
                return `<tr class="${rowCls}" ${row.castId ? `data-open-cast="${row.castId}" style="cursor:pointer" title="Clique para ver dossiê"` : ''}>
                  <td class="col-pos">#${row.pos} ${deltaTag}</td>
                  <td class="col-name">
                    <strong>${safe(row.name)}</strong>
                    ${row.isPlayer ? '<span class="you-pill">VOCÊ</span>' : ''}
                    ${row.castId ? '<span class="cast-pill">ELENCO ↗</span>' : ''}
                  </td>
                  <td class="col-year">${safe(row.year)}</td>
                  <td class="col-power">${safe(row.power)}</td>
                  <td class="col-tier"><span class="tier-badge tier-${row.pos <= 10 ? 'elite' : row.pos <= 30 ? 'top' : row.pos <= 60 ? 'mid' : 'cut'}">${safe(row.tag)}</span></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>

        <div class="button-row">
          <button class="primary" data-action="${save ? 'resume' : 'menu'}">${save ? 'VOLTAR À HISTÓRIA' : 'VOLTAR AO MENU'}</button>
          <button class="secondary" data-action="cast">VER DOSSIÊ DOS ALUNOS</button>
        </div>
      </div>
    </main>`);
  }

  function dossier() {
    if (!save) { menu(); return; }
    screen = 'dossier';
    drawerOpen = false;
    const arq = ARQUETIPOS.find(a => a.id === save.perfil.arquetipo);
    const pod = PODERES.find(p => p.id === save.perfil.poder_id);
    const traits = save.perfil.caracteristicas.map(id => CARACTERISTICAS.find(c => c.id === id)?.nome || id);

    layout(`<main class="panel-view">
      <div class="panel">
        <div class="kicker">ARQUIVO VOUGHT // CALOURO (1º ANO)</div>
        <h1>${safe(save.perfil.nome)} (${save.perfil.idade} anos)</h1>
        <p class="fine">Ano Letivo: <strong>1º Ano (Calouro)</strong> • Pronomes: <strong>${safe(save.perfil.pronomes)}</strong> • Ranking Atual: <strong>#${save.perfil.ranking_campus}/100 (${safe(getRankTier(save.perfil.ranking_campus))})</strong> • Arquétipo: <strong>${safe(arq?.nome || '')}</strong></p>
        <p>Origem: <b>${safe(labelOf(ORIGENS,save.perfil.origem))}</b> · Motivação: <b>${safe(labelOf(MOTIVOS,save.perfil.motivacao))}</b></p><p>Personalidade atual: <b>${safe(labelOf(ARQUETIPOS,save.perfil.personalidade||save.perfil.arquetipo))}</b></p><h2>Mutação Registrada</h2>
        <p><strong>${safe(pod?.nome || '')}</strong> — ${safe(pod?.desc || '')}</p>
        <h2>Atributos</h2>
        <div class="button-row">
          ${ATRIBUTOS_INFO.map(a => `<span class="opt-badge">${safe(a.nome.toUpperCase())}: ${save.atributos[a.id]}</span>`).join('')}
        </div>
        <h2>Características (8)</h2>
        <div class="button-row">
          ${traits.map(t => `<span class="opt-badge">${safe(t)}</span>`).join('')}
        </div>
        <div class="button-row">
          <button class="primary" data-action="resume">VOLTAR À HISTÓRIA</button>
          <button class="secondary" data-action="ranking">VER RANKING #1–#100</button>
          <button class="secondary" data-action="journal">DIÁRIO DE ESCOLHAS</button>
        </div>
      </div>
    </main>`);
  }

  function journal() {
    if (!save) { menu(); return; }
    screen = 'journal';
    drawerOpen = false;
    const entries = (save.history || []).slice().reverse().map(h => `
      <li>
        <small>${safe(h.time)}</small>
        <span>${safe(h.label)}</span>
        ${(h.changes || []).length ? `<div class="affinity-changes">${h.changes.map(c => {
          const isUp = ['rank','resource'].includes(c.type) ? c.improved : (c.to > c.from);
          return `<span class="affinity-change ${isUp ? 'positive' : 'negative'}">${safe(c.name)} <strong>${safe(c.from)} ${c.type==='resource'?(c.to>c.from?'↗':'↘'):(isUp?'↗':'↘')} ${safe(c.to)}</strong></span>`;
        }).join('')}</div>` : ''}
      </li>
    `).join('');

    layout(`<main class="panel-view">
      <div class="panel">
        <div class="kicker">REGISTRO DO CAMPUS</div>
        <h1>Diário de Consequências</h1>${save.season190?.c6?fragments130():''}<button class="secondary" data-action="album120">Álbum da temporada</button>
        <div class="dashboard">
          <section>
            <h2>Afinidade e vínculos no campus</h2><p class="fine">Romance mede o interesse demonstrado pelo protagonista (0–100), não a reciprocidade nem o status de namoro. A amizade continua independente.</p>
            ${CAST.map(c => {
              const val = save.bonds[c.id] ?? BASE_BONDS[c.id] ?? 28;
              const rom = c.romanceable ? (save.romance?.[c.id] ?? 0) : 0;
              return `<div class="bond-block">
                <div class="bond">
                  <label>${safe(c.name)}</label>
                  <div class="meter"><i style="width:${val}%"></i></div>
                  <b>${val}</b>
                </div>
                ${romanceAvailable(c.id)?romanceMeter101(c.id):''}
              </div>`;
            }).join('')}
          </section>
          <section>
            <h2>Decisões importantes</h2>${importantDecisionsHtml()}<h2>Memórias dos personagens (${memories119().length})</h2><ol class="history">${memories119().map(m=>`<li><small>${m.people.map(id=>safe(getFirstName(CAST.find(c=>c.id===id)?.name||id))).join(' · ')}</small><span>${safe(m.text119)}</span></li>`).join('')||'<li>Nenhuma memória registrada ainda.</li>'}</ol><h2>Decisões Registradas (${save.history.length})</h2>
            <ol class="history">${entries || '<li>Suas escolhas aparecerão aqui conforme você avança.</li>'}</ol>
          </section>
        </div>
        <div class="button-row">
          <button class="primary" data-action="resume">VOLTAR À HISTÓRIA</button>
          <button class="secondary" data-action="ranking">VER RANKING #1–#100</button>
          <button class="secondary" data-action="cast">VER PERFIL DOS ALUNOS</button>
        </div>
      </div>
    </main>`);
  }

  function chainView() {
    if (!save) enter();
    screen = 'chain';
    drawerOpen = false;
    const flags = save?.flags || {};
    const unlockedCount = CHAIN_REACTIONS.filter(d => chainStage(d, flags) > 0).length;

    const tiles=CHAIN_REACTIONS.map(def=>{const lv=chainStage(def,flags);if(!lv)return `<div class="butterfly-tile is-locked"><b>🧬 ???</b><small>BLOQUEADO</small></div>`;return `<details name="chains119" class="chain-accordion119"><summary class="butterfly-tile is-unlocked"><b>🧬 ${safe(def.title)}</b><small>ATIVO · ESTÁGIO ${lv}/${def.steps.length}</small></summary><div class="butterfly-detail"><ol>${def.steps.map((st,i)=>st.when(flags)?`<li><strong>Prólogo</strong><span>${safe(legacyText198(def.id,i,st,flags))}</span></li>`:'').join('')}</ol></div></details>`;}).join('');
    layout(`<main class="panel-view"><div class="panel"><div class="kicker">SISTEMA DE CONSEQUÊNCIAS</div><h1>Reação em Cadeia</h1><p class="fine">${unlockedCount}/${CHAIN_REACTIONS.length} descobertas.</p><div class="chain-list119">${tiles}</div><div class="button-row"><button class="primary" data-action="${save?'resume':'menu'}">${save?'VOLTAR À HISTÓRIA':'VOLTAR AO MENU'}</button></div></div></main>`);
  }

  // V1.3.2: directory and compact, independent character dossier tabs.
  let castDetail=false, castTab='profile', castPage=0, castSubpage=0, castGroup='students', castBack='list';
  const castTabs=[['profile','Perfil'],['bond','Seu vínculo'],['archive','Descobertas'],['memories','Memórias'],['peers','Outros alunos']];
  function castDirectory(){castDetail=false;castGroup='students';castPage=0;castBack='list';castView();window.scrollTo(0,0);}
  function castStudents(){return inSeason()?ALL_CAST.filter(c=>init190().known.includes(c.id)):CAST;}
  function openCast(id,back='list'){
    if(!castStudents().some(c=>c.id===id))return;
    castSelected=id;castDetail=true;castTab='profile';castSubpage=0;castBack=back;castView();window.scrollTo(0,0);
  }
  function castRank(c){const row=buildFullRankingList().find(r=>!r.isPlayer&&r.name.toLocaleLowerCase('pt-BR')===c.name.toLocaleLowerCase('pt-BR'));return row?'#'+row.pos:(c.role.match(/Rank #([0-9]+)/i)?'#'+c.role.match(/Rank #([0-9]+)/i)[1]:'—');}
  function castPager(page,total,attr){return total>1?`<nav class="cp-pager" aria-label="Paginação"><button data-${attr}="${page-1}" ${page===0?'disabled':''}>‹ Anterior</button><span>${page+1} / ${total}</span><button data-${attr}="${page+1}" ${page>=total-1?'disabled':''}>Próxima ›</button></nav>`:'';}
  function castView(){
    if(!save)enter();screen='cast';drawerOpen=false;
    const people=castStudents(),sel=people.find(c=>c.id===castSelected),main=sel&&CAST.some(c=>c.id===sel.id);
    const actions=`<div class="cp-actions"><button class="secondary" data-action="ranking">Ranking</button><button class="primary" data-action="${save?'resume':'menu'}">${save?'Voltar à história':'Voltar ao menu'}</button></div>`;
    if(!castDetail||!sel){
      castDetail=false;
      const staff=inSeason()?[['hart','Evelyn Hart','Desenvolvimento de Poderes'],['brinker','William Brinker','Simulação de Campo'],['sloane','Adrian Sloane','Psicologia'],['reed','Nathaniel Reed','História'],['blake','Cassandra Blake','Comunicação'],['rosa','Rosa Martinez','Cafeteria'],['vivian','Vivian Sterling','Vought'],['cole','Adrian Cole','Vought'],['audrey','Audrey Bennett','Reitoria']].filter(([id])=>init190().known.includes(id)):[];
      const total=Math.max(1,Math.ceil(people.length/6));castPage=Math.min(Math.max(castPage,0),total-1);
      layout(`<main class="panel-view cp-view"><div class="panel cp-panel cp-university"><div class="kicker">GODOLKIN // CORPO DISCENTE</div><h1>Pessoas do campus</h1><p class="fine cp-lead">Escolha um estudante para abrir seu dossiê.</p>${inSeason()?`<div class="cp-groups"><button data-cast-group="students" aria-pressed="${castGroup==='students'}">Alunos (${people.length})</button><button data-cast-group="staff" aria-pressed="${castGroup==='staff'}">Equipe (${staff.length})</button></div>`:''}${castGroup==='staff'&&inSeason()?`<div class="cp-directory">${staff.map(([id,n,t])=>`<article class="cp-person"><span class="cp-avatar">${safe(n[0])}</span><strong>${safe(n)}</strong><small>${safe(t)}</small></article>`).join('')||'<p class="fine">Equipe ainda não conhecida.</p>'}</div>`:`<div class="cp-directory">${people.slice(castPage*6,castPage*6+6).map(c=>`<button class="cp-person" data-pick-cast="${safe(c.id)}"><span class="cp-card-top"><span class="cp-avatar">${safe(c.name[0])}</span><small class="cp-rank">RANK ${safe(castRank(c))}</small></span><strong>${safe(c.name)}</strong><span class="cp-mini">Afinidade ${save?.bonds?.[c.id]??BASE_BONDS[c.id]??28}/100</span></button>`).join('')}</div>${castPager(castPage,total,'cast-page')}`}${actions}</div></main>`);return;
    }
    const bond=save?.bonds?.[sel.id]??BASE_BONDS[sel.id]??28, social=socialFor(sel.id), rom=main&&sel.romanceable?(save?.romance?.[sel.id]??0):0, flags=save?.flags||{}, first=save?getFirstName(save.perfil.nome):'Você';
    const role=sel.role.replace(/^Rank #\d+\s*[·—-]\s*/i,'');
    const memories=memories119(sel.id);
    const peers=sel.relations||[];
    let body='';
    if(castTab==='profile')body=`<div class="cp-content"><p><b>Poder</b> ${safe(sel.powerDesc)}</p><p><b>Personalidade</b> ${safe(sel.personality)}</p><p class="fine">${safe(sel.bio)}</p><details class="cp-disclosure"><summary>Rotina habitual</summary><p>${Object.entries(sel.depth.routine||{}).map(([t,l])=>safe(({morning:'Manhã',afternoon:'Tarde',night:'Noite'})[t])+': '+safe(MAP_PLACES.find(p=>p[0]===l)?.[1]||'Em descoberta')).join(' · ')}</p></details></div>`;
    if(castTab==='bond')body=`<div class="cp-content"><div class="cp-bond-head"><strong>${safe(first)} · ${safe(bond>=75?'Amizade próxima':bond>=55?'Boa convivência':bond>=40?'Conhecendo-se':bond>=25?'Cautela inicial':'Tensão')}</strong><p class="fine">${save?(social.trust>=55?'Confiança desenvolvida.':social.trust>=36?'Vínculo em desenvolvimento.':'Confiança inicial, em construção.'):'Inicie uma partida para criar vínculos.'}</p></div><div class="cp-metrics">${[['Afinidade',bond,''],['Confiança',social.trust,'trust'],['Respeito',social.respect,'respect'],['Rivalidade',social.rivalry,'rivalry'],['Proximidade',social.closeness,'closeness']].map(([n,v,k])=>`<div><span>${n}</span><b>${v}/100</b><div class="meter"><i style="width:${v}%"></i></div>${k?socialRecent119(sel.id,k):''}</div>`).join('')}</div>${romanceAvailable(sel.id)?romanceMeter101(sel.id):''}<p class="fine">${romanceAvailable(sel.id)?(save?.season190?.c4?.relationship?.[sel.id]==='compromisso'?'O relacionamento foi confirmado na história. A barra mede o interesse registrado.':'A barra mede o interesse registrado; o estado do vínculo depende da história.'):'Status: '+safe(relationshipBadge119(sel))}</p></div>`;
    if(castTab==='archive')body=`<div class="cp-content"><p><b>História pessoal</b> ${safe(main?sel.depth.title:'Em descoberta')}</p>${(save?.visited||[]).includes('pessoal_'+sel.id)?'<p class="fine">✓ História pessoal visitada no prólogo.</p>':''}<details class="cp-disclosure"><summary>Conversas e atividades</summary>${main?personalArchive(sel):''}${activityArchive119(sel.id)||(!main?'<p class="fine">Nenhuma atividade pessoal registrada.</p>':'')}</details><details class="cp-disclosure"><summary>Gostos e hábitos</summary><p>${flags['gostos_'+sel.id]||flags['revelado_'+sel.id]?safe(sel.depth.hobbies.join(' · ')):'🔒 Descubra conversando no campus.'}</p>${activityArchive119(sel.id)?'<p class="fine">Os encontros vividos estão registrados em Conversas e atividades.</p>':''}</details><details class="cp-disclosure"><summary>Convicções e dilemas</summary><p>${flags['valores_'+sel.id]?safe(sel.depth.conviction+' '+sel.depth.dilemma):'Conheça suas opiniões ao longo da história.'}</p>${discoveries119(sel.id)}</details><details class="cp-disclosure"><summary>Arquivo reservado</summary><p>🔒 Informações ainda não conhecidas.</p></details></div>`;
    if(castTab==='memories'){const total=Math.max(1,Math.ceil(memories.length/4));castSubpage=Math.min(Math.max(castSubpage,0),total-1);body=`<div class="cp-content"><p class="fine">${memories.length} memória(s) registrada(s)</p>${memories.slice(castSubpage*4,castSubpage*4+4).map(m=>`<div class="cp-memory">${safe(m.text119)}</div>`).join('')||'<p>Nenhuma memória registrada.</p>'}${castPager(castSubpage,total,'cast-subpage')}</div>`;}
    if(castTab==='peers'){const total=Math.max(1,Math.ceil(peers.length/3));castSubpage=Math.min(Math.max(castSubpage,0),total-1);body=`<div class="cp-content">${peers.slice(castSubpage*3,castSubpage*3+3).map(r=>{const v=peerScore(sel.id,r);return `<details class="cp-disclosure cp-peer"><summary><strong>${safe(r.target)}</strong><small>${safe(v>=75?'Muito próximos':v>=55?'Boa convivência':v>=40?'Colegas':v>=25?'Cautela':'Atritos')} · ${v}/100</small><div class="meter"><i style="width:${v}%"></i></div></summary><p><b>Como se conheciam no início:</b> ${safe(r.desc)}</p>${peerLast119(sel.id,r)||'<p class="fine">Nenhum novo acontecimento registrado.</p>'}</details>`;}).join('')||'<p class="fine">Relações ainda em descoberta.</p>'}${castPager(castSubpage,total,'cast-subpage')}</div>`;}
    layout(`<main class="panel-view cp-view"><div class="panel cp-panel"><button class="cp-back" data-cast-back="1">‹ ${castBack==='ranking'?'Voltar ao ranking':'Todos os alunos'}</button><div class="cp-hero"><span class="cp-avatar">${safe(sel.name[0])}</span><div><div class="kicker">RANK ${safe(castRank(sel))} · ${safe(sel.age)}</div><h1>${safe(sel.name)}</h1><p>${safe(role)}</p></div></div><div class="cp-tags"><span>${safe(sel.archetype)}</span><span>${safe(relationshipBadge119(sel))}</span></div><div class="cp-tabs" aria-label="Seções do dossiê">${castTabs.map(([id,n])=>`<button data-cast-tab="${id}" aria-pressed="${castTab===id}">${n}</button>`).join('')}</div><section aria-label="${safe(castTabs.find(t=>t[0]===castTab)?.[1])}">${body}</section>${actions}</div></main>`);
  }

  function slotsView() {
    screen = 'slots';
    drawerOpen = false;
    layout(`<main class="panel-view">
      <div class="panel">
        <div class="kicker">LINHAS DO TEMPO</div>
        <h1>Partidas e Slots</h1>
        <p class="fine">Gerencie até 3 estudantes diferentes no mesmo navegador.</p>
        <div class="slot-grid">
          ${[1, 2, 3].map(n => {
            const s = readSlot(n);
            return `<div class="slot-card ${n === slot ? 'active' : ''}">
              <small>SLOT ${n} ${n === slot ? '· ATIVO' : ''}</small>
              <h2>${s ? safe(s.perfil.nome) : 'Vazio'}</h2>
              <p>${s ? `Calouro • Rank #${s.perfil.ranking_campus}/100 • ${safe(SCENES[s.node]?.title || '')}` : 'Nenhum aluno matriculado'}</p>
              <button class="${n === slot ? 'primary' : 'secondary'}" data-slot="${n}">${n === slot ? 'SLOT SELECIONADO' : 'USAR ESTE SLOT'}</button>
            </div>`;
          }).join('')}
        </div>
        <div class="button-row">
          <button class="secondary" data-action="export">EXPORTAR SAVE</button>
          <button class="secondary" data-action="import">IMPORTAR SAVE</button>
          <button class="primary" data-action="menu">MENU PRINCIPAL</button>
        </div>
      </div>
    </main>`);
  }

  let phoneApp='home', phoneContact='';
  const phoneApps=[['messages','✉','Mensagens'],['feed','V+','Vought+'],['contacts','☷','Contatos'],['map','▧','Mapa'],['agenda','◷','Agenda'],['ranking','★','Ranking'],['news','▤','Notícias'],['files','▣','Arquivos'],['profile','◉','Perfil']];
  const phoneReady=()=>save?.visited?.includes('chegada_campus');
  const reputation=()=>{if(save?.season190){const a=save.season190.stats;return {popularidade:a.popularidade,aprovacao:a.publica,credibilidade:a.credibilidade,controversia:a.controversia};}const f=save.flags||{}, p=phoneData(); const rank=save.perfil.ranking_campus; const count=ks=>ks.filter(k=>f[k]).length; return {popularidade:clampSocial(22+Math.round((100-rank)/2)+p.posts.length*2+count(['salvou_clara','f5_usou_poder'])*5),aprovacao:clampSocial(35+count(['t2_dir_ambicioso','t2_dir_diplomatico','t3_dir_concordou','ar2_confirmou_zoe'])*12-count(['t2_dir_questionou','f4_zoe_confronto'])*9),credibilidade:clampSocial(40+count(['t4_contou_tudo','f2_matteo_honesto','salvou_clara'])*9+p.replies.filter(r=>r.kind===0).length*3),controversia:clampSocial(10+count(['t2_dir_questionou','ar2_criticou_matteo','f4_zoe_confronto','f2_matteo_desafiou'])*13+p.posts.filter(x=>x.kind===1).length*5)};};
  function phoneData(){return save.phone ||= {read:[],replies:[],likes:[],following:[],posts:[],comments:{}};}
  function phoneMessages(){const v=save.visited, f=save.flags; const m=[]; const add=(id,who,text,extra={})=>m.push({id,who,text,...extra});
    if(v.includes('chegada_campus'))add('welcome','godolkin','Godolkin: bem-vindos! Confiram a agenda da recepção.');
    if(v.includes('calouros_1')||v.includes('dorm_f'))add('clara1','clara','E aí, já conseguiu se localizar?');
    if(v.includes('calouros_1')||v.includes('dorm_m'))add('luka1','luka','A recepção parece um comercial interminável, né?');
    if(v.includes('arcadas_1')||v.includes('dorm_f'))add('maya1','maya','Se precisar de um lugar tranquilo, a biblioteca costuma estar vazia.');
    if(v.includes('arcadas_1')||v.includes('dorm_m'))add('otavio1','otavio','Se quiser companhia no almoço, me avisa.');
    if(v.includes('elite_1')||v.includes('arena_2'))add('zoe1','zoe','Primeiras impressões contam. Nos vemos na Torre Norte.');
    if(v.includes('elite_1')||v.includes('festa_2'))add('matteo1','matteo','Espero que esteja se adaptando. Godolkin não é só o ranking.');
    if(f.salvou_clara)add('clara2','clara','Sobre a arena… obrigada por ter pensado em mim.');
    if(f.favor_aceito||f.favor_recusado)add('clara3','clara',f.favor_aceito?'Obrigada por me ouvir mais cedo.':'Ainda estou pensando na nossa conversa.');
    if(v.includes('almoco_saida')||v.includes('tarde_6'))add('lunch','group','Otávio: alguém vai passar no dormitório antes da festa?');
    if(v.includes('festa_7'))add('mystery','group','Maya: precisamos conversar sobre o que descobrimos hoje.');
    if(inSeason()){add('c1_calendar','godolkin','O portal publicou a agenda da primeira semana.');if(v.includes('c1_free_intro'))add('c1_clubs','group','Clara: clubes abertos nesta semana. Quem vai aparecer?');if(f.c1_promise)add('c1_promise','otavio','Valeu pelo apoio ao curta! A apresentação será na quarta semana.');if(v.includes('c1_nicolas'))add('c1_nicolas','group','Maya: registrei a inconsistência da transferência. Vamos separar fatos e hipóteses.');}
    if(inSeason()){
      if(v.includes('c1_hart')&&v.includes('c1_team_result'))add('c1_hart_chat','luka','A Hart conseguiu me fazer anotar mais coisas numa aula do que eu anotei na recepção inteira. Como foi sua avaliação?');
      if(f.c1_story_clara)add('c1_clara_music','clara','O Kieran colocou outra música de comercial de energético na lista. Minha paciência está em avaliação também.');
      if(f.c1_story_luka)add('c1_luka_movie','luka','Tô montando a lista de filmes pro próximo fim de semana. Terror com final bom, de preferência.');
      if(f.c1_story_maya)add('c1_maya_books','maya','Separei dois livros na biblioteca. Um tem um final ótimo; o outro dá vontade de discutir com a autora.');
      if(f.c1_story_otavio)add('c1_otavio_film','otavio','Consegui organizar mais uma página do roteiro. Agora só faltam umas cinquenta decisões pequenas.');
      if(f.c1_story_matteo)add('c1_matteo_food','matteo','A Brenda me lembrou de levar as receitas pro clube. Pelo menos na cozinha ninguém pede entrevista.');
      if(f.c1_story_zoe)add('c1_zoe_photo','zoe','Fiquei pensando no projeto de fotos. Vou selecionar algumas imagens sem edição para a próxima atividade.');
      if(v.includes('c1_friday'))add('c1_week_group','group','Clara: sobrevivemos à primeira semana. Isso devia valer crédito acadêmico.');
    }
    if(v.includes('c2_start')){
      if(v.includes('c2_start')){add('c2_group_luka','group','li o regulamento. Fiz um resumo.',{sender:'Luka',noReply:true,readAlias:'c2_group'});add('c2_group','group','se tiver mais de uma página eu não leio.',{sender:'Clara'});add('c2_schedule','godolkin','Desafio de Ascensão: avaliações na sexta-feira. Consulte o portal acadêmico.');}
      if(v.includes('pessoal_clara'))add('Prólogo','A fotografia de Clara','Clara mostrou uma lembrança antiga de sua amizade com Matteo.',['clara']);if(v.includes('c1_act_zoe'))add('I','Além da fotografia perfeita','Zoe e Sienna mostraram fotos do campus durante a atividade.',['zoe','sienna']);if(v.includes('c2_archive'))add('c2_archive_msg','luka','A foto do mural tem uma data interessante. Vamos conversar quando der.');
      if(f.c2_story_clara)add('c2_clara_msg','clara','O repertório sobreviveu ao Kieran. Até agora.');
      if(f.c2_story_luka)add('c2_luka_msg','luka','O Enzo ainda defende a teoria do cachorro. Preciso de um novo filme.');
      if(f.c2_story_maya)add('c2_maya_msg','maya','Terminei a nova versão do conto. Acho que agora faz mais sentido.');
      if(f.c2_story_otavio)add('c2_otavio_msg','otavio','O cartaz finalmente está do lado certo. Pequenas vitórias.');
      if(f.c2_story_matteo)add('c2_matteo_msg','matteo','A Brenda vetou o nome da sobremesa. Injustiça acadêmica.');
      if(f.c2_story_zoe)add('c2_zoe_msg','zoe','Separei algumas fotos para o portfólio. Obrigada pela opinião.');
      if(v.includes('c2_results')){
        add('c2_result_msg','godolkin','As notas do Desafio de Ascensão estão disponíveis no portal.');
        add('c2_echo_group_clara','group','alguém mais viu o comunicado? parece que nem tinha gente na arena.',{sender:'Clara',noReply:true});
        add('c2_echo_group_otavio','group','vi. Espero que a Bea esteja descansando.',{sender:'Otávio'});
        add('c2_echo_zoe','zoe',f.c2_rescued_beatriz?'Ainda tô pensando no que aconteceu. Obrigada por ajudar a Bea.':'Ainda tô pensando no que aconteceu com a Bea. Ela está sendo acompanhada, por enquanto.');
        add('c2_echo_matteo','matteo','A assessoria me pediu um comentário. Vou esperar a Bea decidir se quer falar primeiro.');
        const q=save.season190?.c2,key=f.c2_team,team=TEAMS199[key];
        if(team&&q?.placement){const texts={clara:'Depois de hoje, eu voto por uma semana sem uniforme de competição.',luka:'Guardei as notas. Depois a gente compara com calma.',sofia:'Gostei de trabalhar com vocês. Eu tava bem nervosa antes da primeira prova.',matteo:'Valeu pelo trabalho de hoje. A gente aprendeu bastante.',zoe:'Obrigada por dividir essa semana com a equipe.',beatriz:'Ainda vou descansar um pouco. Obrigada por lembrar de mim.',valerie:'Quero comparar a avaliação com o que a gente treinou.',maya:'Gostei de ver como cada pessoa contribuiu de um jeito.',aisha:'Finalmente posso fechar minha pasta de anotações.',otavio:'Hoje eu só quero um filme e uma cadeira confortável.',marcus:'A equipe merece um descanso depois de hoje.',enzo:'Já tô pensando no próximo encontro do pessoal.'};
          for(const name of team.slice(1)){const npc=ALL_CAST.find(c=>c.name===name);if(npc&&npc.id!=='beatriz')add('c2_echo_team_'+npc.id,npc.id,(q.placement===1?'A gente ficou em primeiro! ':'A gente terminou em '+q.placement+'º. ')+(texts[npc.id]||'Foi bom trabalhar com vocês.'));}
        }
      }
    }
    if(v.includes('c3_start')){add('c3_schedule','godolkin','A mostra de cinema acontece na sexta-feira da quarta semana.');add('c3_g1','group','alguém mais viu a reportagem?',{sender:'Clara',noReply:true});add('c3_g2','group','vi. A matéria não explica a falha do equipamento.',{sender:'Luka'});}
    if(f.c3_story_clara)add('c3_msg_clara','clara','O Kieran prometeu não mudar a última música. Vamos ver quanto tempo dura.');
    if(f.c3_story_luka)add('c3_msg_luka','luka','Hoje eu consegui jogar sem consultar as notas da Ascensão. Pequenos progressos.');
    if(f.c3_story_maya)add('c3_msg_maya','maya','Acho que encontrei um final para o conto. Depois quero saber o que você achou.');
    if(f.c3_story_otavio)add('c3_msg_otavio','otavio','A última cena ficou pronta. Finalmente posso parar de assistir àquela cadeira.');
    if(f.c3_story_matteo)add('c3_msg_matteo','matteo','A Brenda aprovou o molho. Isso devia valer um diploma.');
    if(v.includes('c3_zoe_maya'))add('c3_msg_zoe','zoe','Pedi a retirada da campanha. Vou manter a exposição do meu jeito.');
    if(v.includes('c3_photo'))add('c3_fest_msg','group','foi bom ver vocês fora das aulas.',{sender:'Maya'});
    if(v.includes('c3_film_after'))add('c3_film_msg','otavio','Valeu por comparecer. Foi importante pra mim e pra equipe.');
    if(v.includes('c4_announce'))add('c4_schedule','godolkin','Future Stars: palestras, oficinas e gala na sexta-feira da semana 6.');
    if(v.includes('c4_bea_notice'))add('c4_bea_project','beatriz','Terminei o esboço do broche. Vou mostrar no clube quando puder.',{noReply:true});
    if(v.includes('c4_bea_absent'))add('c4_zoe_absent','zoe','A Bea ainda não respondeu. Se ela falar com você, me avisa.');
    if(v.includes('c4_transfer'))add('c4_zoe_transfer','zoe','A secretaria só confirmou a transferência. Nenhum destino informado.');
    if(v.includes('c4_free_intro'))for(const id of C4_IDS){if(f['c3_invite_'+id]==='aceitou'||f['c3_invite_'+id]==='grupo')add('c4_agenda_'+id,id,'A atividade combinada está na programação desta semana: '+C4_EVENTS[id]+'.',{noReply:true});}
    if(v.includes('c4_otavio_offer'))add('c4_otavio_work','otavio','A oficina de roteiro tem uma sessão de comédia. Vou conferir as condições.');
    if(v.includes('c4_gala_end'))add('c4_gala_done','group','amanhã vamos reunir o catálogo e os registros.',{sender:'Luka'});
    if(v.includes('c5_announce'))add('c5_schedule','godolkin','Semana das Famílias: confira a programação no portal.');
    if(v.includes('c5_clara_mother'))add('c5_clara_note','clara','Minha mãe gravou a apresentação. Pelo menos consegui tocar o que queria.');
    if(f.c5_bea_family)add('c5_zoe_family','zoe','A família da Bea também está tentando conseguir notícias. Se souber de alguma coisa, me avisa.');
    if(v.includes('c5_invite'))add('c5_party_msg','group','sábado, jardins. vou levar os cartões do jogo.',{sender:'Luka'});
    if(v.includes('c5_goodnight'))add('c5_otavio_album','otavio','Amanhã vou organizar os registros da noite. Quero guardar as fotos engraçadas também.');
    if(v.includes('c6_start')){add('c6_luka_group','group','aceito recursos sobre o jogo da festa por escrito.',{sender:'Luka',noReply:true});add('c6_zoe_group','group','vocês são insuportáveis. bom domingo.',{sender:'Zoe',noReply:true});}if(v.includes('c6_wake')){add('c6_luka_wake','luka','Já acordou? A gente ainda vai se encontrar?',{noReply:true});}if(v.includes('c6_separation')){add('c6_clara_away','clara','Vou continuar ajudando, mas não quero participar das reuniões agora.',{noReply:true});add('c6_zoe_after','zoe','Vou procurar a secretaria amanhã com o Matteo.',{noReply:true});}const seen=new Set();return m.filter(x=>{if(seen.has(x.id))return false;seen.add(x.id);return true;}).map(x=>{if(x.who==='group'&&!x.sender){const match=x.text.match(/^([^:]{2,25}):\s*(.+)$/s);if(match)return {...x,sender:match[1],text:match[2]};}return x;});
  }
  const phoneReplyOptions={"welcome": ["Valeu! Vou conferir a agenda.", "Onde fica a recepção?", "Vou me organizar por aqui."], "clara1": ["Mais ou menos. Esse campus é enorme.", "Já sim! Valeu por perguntar.", "Ainda estou explorando, depois te conto."], "luka1": ["Sim! Parece que estamos num anúncio.", "Achei interessante, até.", "Só quero saber quando acaba."], "maya1": ["Valeu pela dica. Gosto de lugares tranquilos.", "Talvez eu passe por lá mais tarde.", "Por enquanto vou ficar no pátio."], "otavio1": ["Boa ideia! Podemos almoçar juntos.", "Valeu pelo convite, vou ver meu horário.", "Hoje vou almoçar por conta própria."], "zoe1": ["Até a Torre Norte, então.", "Prefiro que me conheçam aos poucos.", "Ainda não decidi se vou."], "matteo1": ["Estou me adaptando. Obrigado por perguntar.", "Interessante ouvir isso de você.", "Ainda estou formando minha opinião."], "clara2": ["Fico feliz que esteja bem.", "Foi uma decisão de equipe.", "Podemos conversar sobre isso depois."], "clara3": ["Também fiquei pensando nisso.", "Espero que entenda minha decisão.", "Podemos conversar com calma depois."], "lunch": ["Vou passar no quarto antes da festa.", "Ainda tenho algumas coisas para fazer.", "Encontro vocês mais tarde."], "mystery": ["Concordo. Vamos conversar com calma.", "Precisamos separar fatos de rumores.", "Prefiro deixar essa conversa para amanhã."], "c1_calendar": ["Valeu. Vou organizar meus horários.", "Quero ver essa agenda agora.", "Tomara que eu consiga acompanhar tudo."], "c1_clubs": ["Quero passar no clube de música.", "Talvez eu dê uma olhada no clube de cinema.", "Ainda estou decidindo onde aparecer."], "c1_promise": ["Quando chegar o dia, eu apareço.", "Quero ver como esse curta vai ficar.", "Depois me conta se precisar de ajuda."], "c1_nicolas": ["Certo. Vamos separar fatos de hipóteses.", "Se descobrir algo novo, me avisa.", "Isso me deixou ainda mais desconfiado."]};
  Object.assign(phoneReplyOptions,{c2_group:['Manda o resumo.','A Clara tem razão.','Leio depois do café.'],c2_schedule:['Vou conferir a agenda.','Obrigado pelo aviso.'],c2_archive_msg:['Vamos comparar com o boletim.','Conversamos depois da aula.'],c2_clara_msg:['Quero ouvir quando estiver pronto.','Boa sorte com o ensaio.'],c2_luka_msg:['Vou pensar em outra sugestão.','O cachorro merece respeito.'],c2_maya_msg:['Quero saber como terminou.','Boa sorte com a coletânea.'],c2_otavio_msg:['Um problema a menos.','Boa sorte com o curta.'],c2_matteo_msg:['A Brenda está certa.','Quero saber qual era o nome.'],c2_zoe_msg:['Quero ver o resultado.','Boa sorte com o projeto.'],c2_result_msg:['Vou consultar as notas.','Obrigado pelo aviso.'],
    c1_hart_chat:['Foi interessante. Ainda tenho muito para aprender.','Também fiz várias anotações.','Depois a gente compara as avaliações.'],
    c1_clara_music:['A lista precisa de uma intervenção musical.','Quero ouvir o repertório quando estiver pronto.','Boa sorte com o Kieran.'],
    c1_luka_movie:['Escolhe um que surpreenda no final.','Vou pensar em alguma recomendação.','Podemos decidir com o grupo.'],
    c1_maya_books:['Agora fiquei curioso sobre os dois.','Quero saber qual é o final bom.','Depois me conta o que achou.'],
    c1_otavio_film:['Uma página de cada vez.','Depois me conta como ficou.','Boa sorte com o roteiro.'],
    c1_matteo_food:['Pelo menos o clube tem uma vantagem.','Quero saber quais receitas você escolheu.','Boa sorte na próxima atividade.'],
    c1_zoe_photo:['Acho legal mostrar o campus de outro jeito.','Quero conhecer o resultado do projeto.','Boa sorte com a seleção.'],
    c1_week_group:['Finalmente chegou sexta!','Não dá ideia pra reitoria.','Ainda estou tentando entender os horários.']
  });
  Object.assign(phoneReplyOptions,{c2_echo_group_otavio:['Também espero.','A gente pode conversar sobre o comunicado depois.','Vamos deixar ela descansar.'],c2_echo_zoe:['Como ela está agora?','Espero que publiquem o relatório.','Foi um dia complicado.'],c2_echo_matteo:['Acho justo ouvir a Bea primeiro.','Tomara que respeitem a decisão dela.','A gente conversa amanhã.']});
  Object.assign(phoneReplyOptions,{c3_schedule:['Vou conferir o horário.','Obrigado pelo aviso.'],c3_g2:['Acho que a matéria podia ser mais completa.','Vamos perguntar como a Bea está.'],c3_msg_clara:['Quero ouvir a versão final.','Boa sorte com a lista.'],c3_msg_luka:['Que bom que conseguiu aproveitar.','Depois a gente joga de novo.'],c3_msg_maya:['Quero ler quando estiver pronto.','Boa sorte com o texto.'],c3_msg_otavio:['Parabéns pela edição.','Que venha a mostra.'],c3_msg_matteo:['A Brenda é uma avaliadora exigente.','Parabéns pelo molho.'],c3_msg_zoe:['Espero que respeitem sua decisão.','Boa sorte com a exposição.'],c3_fest_msg:['Foi uma noite boa.','Precisamos de mais eventos assim.'],c3_film_msg:['Parabéns pelo filme.','Que bom que deu tudo certo.']});
  Object.assign(phoneReplyOptions,{c4_zoe_absent:['Aviso se receber alguma notícia.','Espero que a secretaria esclareça.'],c4_zoe_transfer:['O destino precisa ser esclarecido.','Vamos registrar o que sabemos.'],c4_otavio_work:['Boa sorte com a oficina.','É importante confirmar a autoria.'],c4_schedule:['Vou conferir a agenda.'],c4_gala_done:['Combinado.','Vamos separar fatos de hipóteses.']});
  Object.assign(phoneReplyOptions,{c5_schedule:['Vou conferir a programação.'],c5_clara_note:['Que bom que ela conseguiu gravar.','Quero saber como ficou.'],c5_zoe_family:['Se tiver notícia, eu aviso.','Vamos continuar procurando respostas.'],c5_party_msg:['Combinado.','Levo alguma coisa para comer.'],c5_otavio_album:['Quero ver as que ficaram engraçadas.','Boa ideia, guarda tudo.']});
  const replyOptions=m=>phoneReplyOptions[m.id]||(m.id.startsWith('c2_echo_team_')?['Gostei de participar com vocês também.','Vamos descansar um pouco.','Depois a gente conversa sobre as notas.']:["Entendi.","Vamos conversar depois."]);
  const phoneName=id=>id==='group'?'Grupo Godolkin':id==='godolkin'?'Portal Godolkin':ALL_CAST.find(c=>c.id===id)?.name||id;
  const phoneRead200=(m,p)=>p.read.includes(m.id)||!!(m.readAlias&&p.read.includes(m.readAlias));
  const unreadPhone=()=>phoneReady()?phoneMessages().filter(m=>!phoneRead200(m,phoneData())).length:0;
  const PHONE_COLORS200={clara:'#ef93b6',luka:'#8fbbff',maya:'#c7a3f5',otavio:'#7fdbc2',matteo:'#ffab72',zoe:'#f4d15d',group:'#e9ba24',godolkin:'#e9ba24'};
  const phoneColor200=id=>PHONE_COLORS200[id]||'#bcc9e4';
  const phoneAffinity200={clara1:[1],luka1:[0],maya1:[0],otavio1:[0],zoe1:[0],matteo1:[0],clara2:[0],clara3:[0],c1_promise:[0,2],c1_hart_chat:[2],c1_clara_music:[1],c1_luka_movie:[0,1],c1_maya_books:[0,1],c1_otavio_film:[0,1],c1_matteo_food:[1],c1_zoe_photo:[0,1],c2_archive_msg:[0],c2_clara_msg:[0],c2_luka_msg:[0],c2_maya_msg:[0],c2_otavio_msg:[0],c2_matteo_msg:[1],c2_zoe_msg:[0],c2_echo_zoe:[0],c2_echo_matteo:[0]};
  function awardPhone200(m,kind,r){if(!ALL_CAST.some(c=>c.id===m.who)||!(phoneAffinity200[m.id]?.includes(kind)||(kind===0&&(m.id.startsWith('c2_echo_team_')||m.id.startsWith('c3_msg_')||m.id.startsWith('c4_zoe_')||m.id==='c4_otavio_work'||m.id==='c3_film_msg'))))return;const from=save.bonds[m.who]??BASE_BONDS[m.who]??28;save.bonds[m.who]=clampSocial(from+1);r.affinity200=save.bonds[m.who]-from;}
  function phoneSender200(m){return m.sender||phoneName(m.who);}
  function phoneAvatar200(id){return `<span class="phone-avatar" style="--phone-accent:${phoneColor200(id)}">${safe(phoneName(id).slice(0,1))}</span>`;}
  function phoneBubble200(m,p,btn){const r=p.replies.find(x=>x.id===m.id);const id=Object.keys(PHONE_COLORS200).find(k=>k===m.sender?.toLocaleLowerCase('pt-BR'))||(m.sender==='Otávio'?'otavio':m.who);return `<div class="phone-message" style="--phone-accent:${phoneColor200(id)}">${m.who==='group'?`<b class="phone-sender200">${safe(phoneSender200(m))}</b>`:''}${safe(m.text)}<small>Recebida</small></div>${r?`<div class="phone-message outgoing">${safe(r.text)}<small>Enviada ✓${r.affinity200?' · +1 afinidade':''}</small></div>`:m.noReply?'':`<div class="phone-actions"><small>ESCOLHA UMA RESPOSTA</small>${replyOptions(m).map((t,i)=>btn(t,`data-phone-reply="${m.id}:${i}"`)).join('')}</div>`}`;}

  function feedPosts(){const v=save.visited,f=save.flags;const posts=[{id:'welcome',name:'Godolkin Oficial',text:'Bem-vindos à nova turma! A avaliação acontece no Pavilhão B.',likes:2486},{id:'m0',name:'Matteo Valença',text:'Novo semestre. O trabalho continua, mesmo longe das câmeras.',likes:12800},{id:'z0',name:'Zoe Lee',text:'Boa sorte aos novos estudantes. Primeiras impressões importam.',likes:8294}];if(v.includes('arena_2'))posts.push({id:'arena',name:'Godolkin Oficial',text:f.salvou_clara?'A avaliação dos calouros chamou atenção pela cooperação entre estudantes.':'A avaliação dos calouros foi concluída. Acompanhem o ranking oficial.',likes:1300});if(v.includes('c1_rank'))posts.push({id:'c1_week',name:'Godolkin Oficial',text:'Resultados da primeira semana disponíveis no ranking oficial.',likes:1530});if(v.includes('c1_announcement'))posts.push({id:'c1_challenge',name:'Godolkin Oficial',text:'O Desafio de Ascensão começa na próxima semana.',likes:2847});if(v.includes('festa_1'))posts.push({id:'tower',name:'Clara Vance',text:'A Torre Norte está lotada. Será que alguém veio só pela conversa?',likes:482});if(v.includes('c2_results'))posts.push({id:'c2_echo_official',name:'Godolkin Oficial',time:'Semana 2 · Sexta',text:'Desafio de Ascensão termina com sucesso! A universidade celebra seus talentos. Uma intercorrência durante as avaliações foi atendida pela equipe responsável; a organização está revisando o ocorrido.',likes:3610,npcComments:[{name:'Zoe Lee',text:'Intercorrência? A Beatriz ficou ferida.'},{name:'Valerie Cross',text:'Espero que o relatório completo também seja divulgado.'},{name:'Clara Vance',text:'Impressionante como conseguem transformar qualquer coisa em propaganda.'}]});if(v.includes('c3_news'))posts.push({id:'c3_news_post',name:'Vought News',time:'Semana 3',text:'Talentos de Godolkin demonstram heroísmo durante competição universitária. Destaque: '+(f.c3_news_focus==='player'?save.perfil.nome:f.c3_news_focus==='matteo'?'Matteo Valença':'Dante Mercer')+'.',likes:4200,npcComments:[{name:'Valerie Cross',text:'Quais foram os critérios da reportagem?'},{name:'Clara Vance',text:'Aparentemente, até salvar alguém precisa de assessoria.'}]});if(v.includes('c3_zoe_post'))posts.push({id:'c3_zoe_post',name:'Vought Lifestyle',text:'Godolkin sem filtros — conheça o campus através das lentes de Zoe Lee.',likes:2300,npcComments:[{name:'Zoe Lee',text:'Eu não autorizei essa publicação.'}]});if(v.includes('c3_film_after')||v.includes('c3_film_absent'))posts.push({id:'c3_film_post',name:'Clube Audiovisual',text:'O que fica — mostra universitária concluída. Parabéns à equipe!',likes:430});if(v.includes('c4_announce'))posts.push({id:'c4_future',name:'Godolkin Oficial',text:'Future Stars: duas semanas de oportunidades profissionais e atividades acadêmicas.',likes:4820});if(v.includes('c4_atrain_after'))posts.push({id:'c4_atrain',name:'Vought News',text:'Trem-Bala conversa com os talentos de Godolkin sobre carreira e desempenho.',likes:9630});if(v.includes('c4_gala_end'))posts.push({id:'c4_gala',name:'Vought News',text:'Future Stars Gala celebra os projetos de Godolkin com convidados especiais.',likes:16240,npcComments:[{name:'Zoe Lee',text:'Ainda espero uma resposta sobre Beatriz.'}]});if(v.includes('c5_announce'))posts.push({id:'c5_family_post',name:'Godolkin Oficial',text:'Semana das Famílias: conheça os projetos de nossos estudantes na mostra universitária.',likes:2580});return [...posts,...phoneData().posts.map((p,i)=>({id:'player'+i,name:save.perfil.nome,text:p.text,likes:12+i*3}))].reverse();}
  function phoneView(){if(!phoneReady()){game();return;}screen='phone';drawerOpen=false;const p=phoneData(), msgs=phoneMessages(), rep=reputation();const btn=(label,attr)=>`<button class="phone-btn" ${attr}>${safe(label)}</button>`;let content='';
    if(phoneApp==='home')content=`<div class="phone-hero200"><small>VOUGHT TECHNOLOGY</small><h2>Godolkin Mobile</h2><p>${isC6()?'Semanas 9 e 10':isC5()?'Semanas 7 e 8':isC4()?'Semanas 5 e 6':isC3()?'Semanas 3 e 4':isC2()?'Semana 2':isC1()?'Semana 1':'Primeiro dia'} · ${safe(SCENES[save.node]?.time||'Campus')}</p></div><div class="phone-grid">${phoneApps.map(([id,icon,name])=>`<button data-phone-app="${id}"><strong>${icon}</strong>${name}${id==='messages'&&unreadPhone()?` <small>${unreadPhone()}</small>`:''}</button>`).join('')}</div>`;
    else if(phoneApp==='messages'){if(!phoneContact){const latest=[...new Map(msgs.map(m=>[m.who,m])).values()].reverse();content=`<div class="phone-app-title"><h2>Conversas</h2><small>${unreadPhone()} não lidas</small></div>`+latest.map(m=>{const unread=msgs.filter(x=>x.who===m.who&&!phoneRead200(x,p)).length;return `<button class="phone-thread" data-phone-contact="${safe(m.who)}">${phoneAvatar200(m.who)}<span class="thread-body"><b>${safe(phoneName(m.who))}</b><span>${safe(m.sender?m.sender+': '+m.text:m.text)}</span></span>${unread?`<small class="phone-unread200">${unread}</small>`:''}</button>`;}).join('');}else{const thread=msgs.filter(m=>m.who===phoneContact);content=`<div class="chat-head">${phoneAvatar200(phoneContact)}<div><h3>${safe(phoneName(phoneContact))}</h3><small>Godolkin Mobile · ${phoneContact==='group'?'Grupo':phoneContact==='godolkin'?'Institucional':'Conversa privada'}</small></div></div><div class="phone-chat200">${thread.map(m=>phoneBubble200(m,p,btn)).join('')}</div>`+btn('‹ Conversas','data-phone-app="messages"');}}

    else if(phoneApp==='feed')content=`<div class="phone-app-title feed-brand"><h2>VOUGHT<span>+</span></h2><small>Campus • Feed</small></div><div class="phone-compose"><textarea id="phone-post" maxlength="240" placeholder="Compartilhe algo sobre seu dia"></textarea>${btn('Publicar','data-phone-publish="1"')}</div>`+feedPosts().map(x=>`<article class="phone-post"><div class="post-author"><span class="phone-avatar">${safe(x.name.slice(0,1))}</span><div><b>${safe(x.name)}</b><small>${safe(x.time||'Campus')}</small></div></div><p>${safe(x.text)}</p>${btn(`${p.likes.includes(x.id)?'♥':'♡'} ${x.likes+(p.likes.includes(x.id)?1:0)}`,`data-phone-like="${x.id}"`)}<div>${(x.npcComments||[]).map(c=>`<p class="fine"><b>${safe(c.name)}</b>: ${safe(c.text)}</p>`).join('')}${(p.comments[x.id]||[]).map(t=>`<p class="fine">${safe(save.perfil.nome)}: ${safe(t)}</p>`).join('')}</div><input id="comment-${x.id}" maxlength="120" placeholder="Comentar">${btn('Enviar',`data-phone-comment="${x.id}"`)}</article>`).join('');
    else if(phoneApp==='contacts')content=ALL_CAST.filter(c=>msgs.some(m=>m.who===c.id)).map(c=>`<article class="phone-post"><b>${safe(c.name)}</b>${btn(p.following.includes(c.id)?'Seguindo':'Seguir',`data-phone-follow="${c.id}"`)}${btn('Mensagem',`data-phone-contact="${c.id}"`)}</article>`).join('')||'<p>Conheça alunos para desbloquear contatos.</p>';
    else if(phoneApp==='agenda'&&inSeason())content=`<p>${isC6()?'Semanas 9 e 10':isC5()?'Semanas 7 e 8 · Semana das Famílias':isC4()?'Semanas 5 e 6 · Semana dos Patrocinadores':isC3()?'Semanas 3 e 4':isC2()?'Semana 2 · Desafio de Ascensão na sexta.':'Semana 1 · Terça e sexta: períodos livres.'}</p>${btn('Abrir portal acadêmico','data-action="academic190"')}`;
    else if(phoneApp==='agenda')content=['08:15 — Recepção','08:30 — Dormitórios e exploração','10:00 — Avaliação','12:00 — Almoço','14:10 — Aula inaugural','16:30 — Intervalo','22:30 — Torre Norte'].map(t=>`<p>${safe(t)}</p>`).join('');
    else if(phoneApp==='news')content=feedPosts().filter(x=>x.name==='Godolkin Oficial').map(x=>`<article class="phone-post">${safe(x.text)}</article>`).join('');
    else if(phoneApp==='files')content=`<p>F-01 · ${save.visited.includes('festa_7')?'Código registrado':'Acesso restrito'}</p>${btn('Abrir arquivo F-01','data-action="investigation"')}`;
    else if(phoneApp==='profile')content=`<h3>${safe(save.perfil.nome)}</h3><p>${Math.max(0,Math.round(rep.popularidade*25))} seguidores · ${p.following.length} seguindo · #${save.perfil.ranking_campus}</p>${Object.entries(rep).map(([k,v])=>`<p>${safe(k)}: ${v}/100</p><progress max="100" value="${v}"></progress>`).join('')}`;
    layout(`<main class="play-view"><section class="virtual-phone"><header><span>${safe(SCENES[save.node]?.time||"Godolkin")}</span><strong>GODOLKIN</strong><span>◉ ▰</span></header>${phoneApp!=='home'?btn('‹ Início','data-phone-app="home"'):''}<div class="phone-content">${content}</div>${btn('Fechar celular','data-action="resume"')}</section></main>`);
  }
  function endingResult(){const f=save.flags||{},r=reputation(), trust=['clara','maya','luka','otavio'].reduce((a,id)=>a+socialFor(id).trust,0)/4;const clues=['mural_visto','viu_cameras_internas','t3_dir_perguntou_transf','f7_perguntou_codigo','detectou_espiao'].filter(k=>f[k]).length;const count=ks=>ks.filter(k=>f[k]).length;const scores=[['A Estrela da Vought',r.aprovacao/10+r.popularidade/10+count(['t2_dir_ambicioso','t3_dir_concordou','f1_centro_salao'])*3,'Uma mensagem da assessoria chega: seu nome entrou na lista de talentos para campanhas. O próximo semestre começa sob os holofotes.'],['O Inconformado',r.controversia/5+count(['t2_dir_questionou','ar2_criticou_matteo','f4_zoe_confronto'])*4,'A direção solicita uma nova reunião. Alguns estudantes começam a questionar as regras ao seu lado.'],['O Estrategista',count(['pacto_duplo','t2_dir_diplomatico','f7_sugeriu_fachada','f4_zoe_perspicaz'])*5+socialFor('zoe').respect/10+socialFor('matteo').trust/10,'Dois grupos enviam convites diferentes. Você terá de administrar alianças e expectativas.'],['O Fantasma',count(['pacto_silencio','f5_discreto','t3_dir_silencio','f2_matteo_misterio'])*5+(100-r.popularidade)/10,'Seu nome quase não aparece no feed. A discrição abre espaço para observar o que outros não percebem.'],['O Pacto',trust/5+count(['pacto_investigacao','t4_contou_tudo','t6_plano_grupo','f7_perguntou_codigo'])*3,'O grupo confirma que estará ao seu lado. A investigação do F-01 será uma responsabilidade compartilhada.']];if(clues>=4&&f.pacto_investigacao)return ['A Anomalia',0,'Um registro confidencial menciona uma inconsistência na sua matrícula. A origem do arquivo permanece desconhecida.',clues];return [...scores.sort((a,b)=>b[1]-a[1])[0],clues];}

  function ending() {
    if (!save) { menu(); return; }
    screen = 'ending';
    if(save.node!=='end'){game();return;}
    const result=recordEnding(); store();
    const f = save.flags || {};
    const firstName = getFirstName(save.perfil.nome);
    const pactText = f.pacto_investigacao
      ? 'Você jurou ao lado de Maya, Luka, Clara e Otávio investigar os registros secretos do subnível F-01.'
      : f.pacto_duplo
      ? 'Você decidiu manter as aparências perto de Matteo e Zoe enquanto coleta provas contra a Vought.'
      : 'Você escolheu o silêncio e a ascensão no Ranking antes de enfrentar o Diretor Caldwell.';

    layout(`<main class="end-view">
      <section class="end-card">
        <div class="kicker">FIM DO PRÓLOGO</div>
        <h1>${safe(result[0])}</h1><p>${safe(result[2])}</p>${epilogueHtml(result)}
        <p>Da infância até o primeiro toque de recolher como calouro, a jornada de <strong>${safe(firstName)}</strong> (${safe(save.perfil.nome)}) está apenas começando.</p>
        <div class="end-summary">
          <h2>RESUMO DO SEU DOSSIÊ</h2><p>Seguidores: ${Math.round(reputation().popularidade*25)} · Memórias: ${(save.memories||[]).length} · Histórias pessoais: ${CAST.filter(c=>save.visited.includes("pessoal_"+c.id)).length}/6 · Pistas: ${result[3]}/5</p><p>Personalidade: ${safe(labelOf(ARQUETIPOS,save.perfil.personalidade||save.perfil.arquetipo))}</p><h2>Decisões importantes</h2>${importantDecisionsHtml()}
          <p>• Aluno Matriculado: <strong>${safe(save.perfil.nome)}</strong></p>
          <p>• Situação Acadêmica: <strong>Calouro (1º Ano) · ${save.perfil.idade} anos</strong></p>
          <p>• Ranking Atual no Campus: <strong>#${save.perfil.ranking_campus} / 100 (${safe(getRankTier(save.perfil.ranking_campus))})</strong></p>
          <p>• Vitalidade: <strong>${save.recursos.vitalidade}%</strong> | Estresse de Poder: <strong>${save.recursos.estresse}%</strong></p>
          <p>• Postura no Pacto: ${safe(pactText)}</p>
        </div>
        <div class="torn-quote-box"><p>“Eles nos criaram para serem heróis na TV. Ninguém perguntou o que acontece quando desligam as câmeras.”</p><span class="torn-quote-watermark">V7</span></div>
        <div class="button-row">
          <button class="primary" data-action="start190">INICIAR CAPÍTULO I ›</button><button class="secondary" data-action="ranking">VER RANKING OFICIAL (#1–#100)</button>
          <button class="secondary" data-action="export">EXPORTAR SAVE DO PRÓLOGO</button><button class="secondary" data-action="gallery">GALERIA DE FINAIS</button><button class="secondary" data-action="acts">REVISITAR ATOS</button>
          <button class="secondary" data-action="journal">DIÁRIO E DECISÕES</button>
          <button class="secondary" data-action="cast">VER RELAÇÕES COM ALUNOS</button>
          <button class="secondary" data-action="menu">MENU PRINCIPAL</button>
        </div>
      </section>
    </main>`);
  }

  const END_EPILOGUES={
    'A Estrela da Vought':'Seu celular vibra. A assessoria enviou um convite para uma apresentação de talentos. No fim da mensagem, há um formulário para confirmar presença. Você deixa a decisão para amanhã. Pela primeira vez, o futuro parece ter uma agenda própria.',
    'O Inconformado':'Uma notificação da reitoria anuncia uma conversa individual sobre as primeiras impressões dos calouros. Você lembra as perguntas que fez durante o dia. Não pretende abandoná-las só porque a universidade prefere respostas simples.',
    'O Estrategista':'Dois convites aparecem no celular: um para conhecer os projetos estudantis, outro para encontrar os colegas. Nenhum exige uma resposta imediata. Você percebe que terá de conciliar expectativas diferentes sem deixar de tomar as próprias decisões.',
    'O Fantasma':'O grupo de avisos recebe uma correção discreta no comunicado sobre o ranking. Você guarda a informação para conversar com Maya amanhã. Não sabe o que significa, mas o detalhe ficou na memória.',
    'O Pacto':'Uma mensagem de Maya chega ao grupo: “Amanhã conversamos. Sem pressa.” Luka reage com um lembrete da aula, Clara reclama do horário e Otávio deseja boa noite. Você deixa o telefone de lado. A história do sexto colocado não terminou, mas ninguém precisa resolvê-la sozinho.',
    'A Anomalia':'O portal acadêmico envia um aviso de revisão cadastral. Há uma referência ao código F-01 junto à sua matrícula. A tela não explica por quê. Você registra a dúvida e decide pedir esclarecimentos quando o dia amanhecer.'
  };
  function epilogueHtml(result){return `<section class="extra-panel epilogue"><div class="kicker">EPÍLOGO · ${safe(result[0])}</div><p>${safe(END_EPILOGUES[result[0]]||result[2])}</p><p class="fine">O Capítulo I está disponível após o resultado do prólogo.</p></section>`;}
  function newPanel(which,title,body){screen=which;drawerOpen=false;layout(`<main class="panel-view"><div class="panel"><div class="kicker">GODOLKIN // ${safe(title.toUpperCase())}</div><h1>${safe(title)}</h1>${body}<div class="button-row"><button class="primary" data-action="${save?'resume':'menu'}">${save?'VOLTAR À HISTÓRIA':'MENU PRINCIPAL'}</button></div></div></main>`);}
  function dialogues(){if(!save){menu();return;}const log=save.dialogueLog||[], n=SCENES[save.node], recorded=log.map(x=>`<details class="extra-panel"><summary>${safe(x.title)} · ${safe(x.time)}</summary>${x.player?.kind==='speech'?`<div class="line spoken protagonist-line"><strong>${safe(getFirstName(save.perfil.nome))} · VOCÊ</strong><span>— ${safe(x.player.text)}</span></div>`:''}${x.parts.map(formatNarrative).join('')}<p class="fine">${x.kind==='speech'?'Sua fala':'Sua escolha'}: ${safe(x.choice)}</p></details>`).reverse().join('');const older=(save.history||[]).slice(0,Math.max(0,(save.history||[]).length-log.length));newPanel('dialogues','Histórico de diálogos',`<p class="fine">Texto das cenas registrado no momento da escolha. Partidas anteriores à 0.18.0 mantêm apenas as escolhas antigas.</p>${recorded||'<p>Nenhuma conversa registrada nesta versão ainda.</p>'}${older.length?`<details class="extra-panel"><summary>Escolhas anteriores à atualização (${older.length})</summary>${older.map(h=>`<p>${safe(h.time)} · ${safe(h.label)}</p>`).join('')}</details>`:''}`);}
  function investigation(){if(!save){menu();return;}const f=save.flags||{},v=save.visited||[], facts=[],questions=[];if(v.includes('tarde_6')||v.includes('festa_7')){facts.push('O sexto colocado deixou de constar como ativo no ranking. A universidade anunciou uma transferência. Maya identificou inconsistências nos registros.');questions.push('Qual é a situação real do estudante?');}if(v.includes('festa_7')){facts.push('Maya encontrou uma referência ao código F-01.');if(!f.c5_f01)questions.push('O que significa F-01 e por que aparece nos registros?');}if(v.includes('c1_nicolas')){facts.push('O nome do sexto colocado é Nicolas Avelar. O comunicado de transferência não coincide com o registro acadêmico.');questions.push('Por que a transferência não está concluída?');}if(v.includes('c1_otavio_history'))facts.push('Otávio relatou ter recebido acompanhamento de Sloane no primeiro ano.');if(v.includes('c2_records_compare'))facts.push('O boletim antigo lista Nicolas como participante da competição.');if(v.includes('c2_records_ask'))facts.push('Eleanor se lembra de Nicolas e de sua participação na competição.');if(v.includes('c2_archive'))facts.push('Uma fotografia pública mostra Nicolas recebendo uma menção de desenvolvimento especializado.');if(v.includes('c2_attention'))questions.push('Por que a administração perguntou sobre as consultas aos registros antigos?');if(v.includes('c2_nicolas')){facts.push('Nicolas recebeu um convite de acompanhamento especializado após a competição anterior.');questions.push('Ele aceitou o convite? Que relação existe entre o programa e a transferência?');}if(v.includes('c2_invite'))facts.push('O portal anunciou novas oportunidades com o mesmo símbolo do programa anterior.');if(f.t3_dir_perguntou_transf)questions.push('O que a reitoria pode esclarecer sobre as transferências?');if(f.detectou_espiao)questions.push('A impressão de estar sendo observado tem alguma relação com o caso?');if(f.c3_doc)facts.push('O folheto público inclui Nicolas na mostra de Estudos Especiais.');if(f.c3_veteran)facts.push('Depoimento: Dante e Valerie lembram a participação de Nicolas na mostra.');if(f.c3_admin)facts.push('Audrey confirmou que a antiga atividade foi encerrada.');if(f.c3_ala_evidence){facts.push('O catálogo da exposição relaciona a antiga mostra ao símbolo do programa.');questions.push('Quem selecionava os participantes e por quê?');}if(f.c3_photo_evidence)facts.push('A fotografia do catálogo mostra Nicolas na antiga atividade antes da transferência.');if(f.c4_elias_test)facts.push('Depoimento de Elias Monroe: Nicolas participou de avaliações especiais com categorias distintas do ranking público.');if(f.c4_bea_transfer){facts.push('Beatriz recebeu uma convocação individual; depois, o portal informou uma transferência sem destino divulgado.');questions.push('Hipótese não confirmada: existe ligação entre os casos de Nicolas e Beatriz?');}if(f.c4_parallel_evidence){facts.push('A descrição pública da mostra antiga inclui critérios de potencial de mutação que não constam no ranking público.');questions.push('Qual era a finalidade das avaliações paralelas?');}if(f.c5_bea_family){facts.push('Depoimento: a família de Beatriz recebeu um aviso de afastamento, mas não conhece o destino dela.');}if(f.c5_elias_doc)facts.push('O programa impresso da antiga mostra contém a referência F-01.');if(f.c5_f01){facts.push('O arquivo acadêmico identifica F-01 como uma série interna de avaliações especiais.');questions.push('Qual é a finalidade do programa? Nicolas e Beatriz foram encaminhados ao mesmo lugar?');}if(v.includes('c6_start')){
    const docs=[], relatos=[], abertas=[];
    if(v.includes('c6_f01_explain131a')){
      docs.push('O boletim de Elias registra uma avaliação de Nicolas depois do anúncio de transferência. Eleanor explicou como distinguir a avaliação da emissão de uma cópia.');
      abertas.push('Quem continuou avaliando Nicolas e onde isso aconteceu?');
    }
    if(v.includes('c6_photo'))docs.push('Uma foto mostra Matteo na sala de convivência na quinta. Ele se lembrava de estar no quarto.');
    if(v.includes('c6_vidro132')||v.includes('c6_cartaz132'))docs.push('O reflexo revelou a pasta na convivência. Zoe encontrou o anexo na copiadora.');
    if(v.includes('c6_second_gap'))docs.push('No anexo de continuidade, há um visto ao lado do nome de Nicolas. A assinatura está cortada.');
    if(v.includes('c6_luka_conflict'))relatos.push('Otávio disse que Sloane o acompanhou depois do acidente na infância. Ela não esclareceu a consulta posterior à alta.');
    if(v.includes('c6_rebuild_choice'))docs.push('A câmera registrou Maya no corredor. O vídeo termina antes da conversa.');
    if(v.includes('c6_maya_reveal'))relatos.push('Maya admitiu que interferiu nas lembranças de quinta e de terça.');
    if(v.includes('c6_tuesday132')){
      relatos.push('Segundo Maya, Caldwell a pressionou. Na quinta, ela afetou o grupo. Na terça, afetou você, Luka e Zoe.');
      abertas.push('Como Caldwell soube da investigação?');
    }
    if(v.includes('c6_return'))relatos.push(f.c6_echo_consent?'Na experiência, o grupo se lembrou de uma marca de presença. A lembrança precisa ser conferida no documento.':'Você ficou de fora. Os colegas relataram ter visto uma marca de presença na lembrança.');
    if(v.includes('c6_final_record')){
      docs.push('O extrato previa registrar a interrupção e o tempo de retorno de uma mutação. A cópia cortada não mostra o resultado de Nicolas.');
      abertas.push('Quem preencheu a lista? A presença registrada não informa onde Nicolas está agora.','Beatriz foi avaliada pelo mesmo programa? Ainda não há um documento que ligue os dois casos.');
    }
    const next={extrato:'Pedir o extrato completo a Eleanor.',presenca:'Identificar quem marcou a presença de Nicolas.',avaliacao:'Comparar o extrato com a proposta de Caldwell.'}[f.c6_final_question];
    const section=(h,items)=>items.length?`<section class="extra-panel"><h2>${h}</h2>${items.map(t=>`<p>• ${safe(t)}</p>`).join('')}</section>`:'';
    newPanel('investigation','Arquivo F-01',`<div class="kicker">VI · HORAS PERDIDAS</div>${next?`<div class="s190-entry"><b>Próximo passo</b><p>${safe(next)}</p></div>`:''}${section('Documentos e imagens',docs)}${section('Depoimentos e lembranças',relatos)}${section('O que falta esclarecer',abertas)}<details class="s190-section"${!docs.length?' open':''}><summary>Até o capítulo V</summary>${section('Fatos anteriores',facts)}${section('Perguntas da época',questions)}</details>`);return;
  }newPanel('investigation','Arquivo F-01',`<p class="fine">Somente informações conhecidas nesta partida. Hipóteses não são provas.</p><section class="extra-panel"><h2>Fatos registrados</h2>${facts.map(x=>`<p>• ${safe(x)}</p>`).join('')||'<p>Nenhum registro disponível neste ponto da história.</p>'}</section><section class="extra-panel"><h2>Perguntas em aberto</h2>${questions.map(x=>`<p>• ${safe(x)}</p>`).join('')||'<p>Ainda não há perguntas registradas.</p>'}</section>`);}
  function convictions(){if(!save){menu();return;}newPanel('convictions','Convicções do protagonista',`<p class="fine">Tendências narrativas, não notas de caráter. As decisões da história modificam os eixos.</p>${AXES.map(([id,a,b])=>{const val=save.convictions?.[id]||0;return `<div class="extra-panel"><div class="axis-label"><span>${safe(a)}</span><span>${safe(b)}</span></div><div class="axis-track"><i style="left:${50+val*2.5}%"></i></div><p class="fine">${val===0?'Em aberto':safe(val>0?b:a)}</p></div>`}).join('')}`);}
  function galleryView(){if(save?.node==='end'){recordEnding();store();}const unlocked=localRead(GALLERY_KEY,{});newPanel('gallery','Galeria de finais',`<p class="fine">${Object.keys(END_EPILOGUES).filter(k=>unlocked[k]).length}/6 finais descobertos neste navegador.</p>${Object.keys(END_EPILOGUES).map(k=>`<section class="extra-panel"><h2>${unlocked[k]?safe(k):'🔒 Final ainda não descoberto'}</h2>${unlocked[k]?`<p>${safe(END_EPILOGUES[k])}</p>`:''}</section>`).join('')}`);}
  function actsView(){if(!save){menu();return;}newPanel('acts','Atos e pontos de salvamento',`<p class="fine">Revisite um ponto registrado em outro slot vazio. O progresso da partida original não será sobrescrito. Atos de saves antigos não têm cópias retroativas.</p>${Object.entries(ACTS).map(([id,title])=>`<div class="extra-panel"><h2>${safe(title)}</h2><p class="fine">${validCheckpoint112(save,id)?'Ponto salvo':'Ainda não registrado nesta versão'}</p>${validCheckpoint112(save,id)?`<button class="secondary" data-replay-act="${id}">Revisitar em novo slot</button>`:''}</div>`).join('')}`);}
  function readingView(){newPanel('reading','Configurações de leitura',`<section class="extra-panel"><h2>Tamanho do texto</h2><div class="button-row">${[['small','Menor'],['normal','Padrão'],['large','Maior']].map(([id,label])=>`<button class="${readingPrefs.size===id?'primary':'secondary'}" data-reading-size="${id}">${label}</button>`).join('')}</div></section><section class="extra-panel"><h2>Modo imersivo</h2><p class="fine">Oculta os indicadores de vitalidade, estresse e progresso; preserva o menu, mapa e celular.</p><button class="secondary" data-reading-toggle="immersive">${readingPrefs.immersive?'Desativar':'Ativar'}</button></section><section class="extra-panel"><h2>Notificações</h2><p class="fine">As memórias continuam sendo registradas mesmo com avisos desativados.</p><button class="secondary" data-reading-toggle="notices">${readingPrefs.notices?'Ocultar avisos':'Mostrar avisos'}</button></section>`);}
  function exportSave() {
    if (!save) enter();
    if (!save) { alert('Nenhuma partida ativa para exportar.'); return; }
    const blob = new Blob([JSON.stringify({...save,achievements100:syncTrophies100(save)}, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GenV_Godolkin_${save.perfil.nome.replace(/\s+/g, '_')}_Slot${slot}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importSave() {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.json,application/json';
    inp.onchange = async () => {
      const f = inp.files?.[0];
      if (!f) return;
      try {
        const obj = JSON.parse(await f.text());
        if (obj.game !== 'genv-campus-godolkin' || !SCENES[obj.node]) {
          throw new Error('Arquivo incompatível com Gen V: Campus Godolkin.');
        }
        if (!obj.romance) obj.romance = { ...BASE_ROMANCE };
        if (typeof obj.lastRankDelta !== 'number') obj.lastRankDelta = 0;
        save = { ...obj, slot };
        store();
        screen = 'game';
        render();
      } catch (err) {
        alert('Erro ao importar: ' + err.message);
      }
    };
    inp.click();
  }

  function render() {
    if(screen==='preview132')showPreview132();else if(screen==='end130')end130();else if(screen==='album120')album120();else if(screen==='end120')end120();else if(screen==='restart112')restartView112();else if(screen==='end110')end110();else if(screen==='end100')end100();else if(screen==='achievements100')achievements100();else if(screen==='end199')end199();else if(screen==='competition199')competition199();else if(screen==='chapters198')chapters198();else if(screen==='profile190')seasonPanel190();else if(screen==='mutation190')mutation190();else if(screen==='academic190')academic190();else if(screen==='chains190')chains190();else if(screen==='people190')people190();else if(screen==='chapterEnd190')chapterEnd190();
    else if (screen === 'family121') familyForm121();
    else if (screen === 'creator') creator();
    else if (screen === 'game') game();
    else if (screen === 'phone') phoneView();
    else if (screen === 'map') mapView();
    else if (screen === 'ranking') rankingView();
    else if (screen === 'dossier') dossier();
    else if (screen === 'journal') journal();
    else if (screen === 'chain') chainView();
    else if (screen === 'cast') castView();
    else if (screen === 'slots') slotsView();
    else if (screen === 'ending') ending();
    else if (screen === 'dialogues') dialogues();
    else if (screen === 'investigation') investigation();
    else if (screen === 'convictions') convictions();
    else if (screen === 'gallery') galleryView();
    else if (screen === 'acts') actsView();
    else if (screen === 'reading') readingView();
    else menu();
  }

  root.addEventListener('toggle',e=>{const d=e.target;if(d?.matches?.('.chain-accordion119')&&d.open)for(const other of root.querySelectorAll('.chain-accordion119[open]'))if(other!==d)other.open=false;},true);

  root.addEventListener('submit', e=>{if(e.target.id!=='family121-form')return;e.preventDefault();const fields=new FormData(e.target);confirmFamily121({mae:fields.get('mae'),pai:fields.get('pai'),responsavel:fields.get('responsavel')});});

  root.addEventListener('input', (e) => {
    if (e.target.id === 'inp-nome' && draft) {
      draft.nome = e.target.value;
      const btn = document.getElementById('btn-creator-next');
      if (btn) btn.disabled = draft.nome.trim().length < 2;
    }
  });

  root.addEventListener('change', (e) => {
    if (!draft) return;
    if (e.target.id === 'sel-idade') draft.idade = Number(e.target.value);
    if (e.target.id === 'sel-pronomes') draft.pronomes = e.target.value;
  });

  root.addEventListener('click', (e) => {
    const zoom=e.target.closest('[data-map-zoom]');if(zoom){mapZoom=Math.max(1,Math.min(2.5,mapZoom+Number(zoom.dataset.mapZoom)*.25));mapView();return;}
    const pin=e.target.closest('[data-map-pin]');
    if(pin){mapSelected=pin.dataset.mapPin;mapView();return;}
    const travel=e.target.closest('[data-map-choice]');
    if(travel){const c=SCENES[save?.node]?.choices?.[Number(travel.dataset.mapChoice)];if(c&&evaluateChoice(c).visible&&evaluateChoice(c).enabled)move(c.to,c);return;}
    const rToast = e.target.closest('#rank-toast');
    if (rToast) {
      rankFlash = null;
      if (rankTimer) clearTimeout(rankTimer);
      rankingView();
      return;
    }
    const toast = e.target.closest('#bf-toast');
    if (toast) {
      chainFlash = null;
      if (chainTimer) clearTimeout(chainTimer);
      toast.remove();
      return;
    }
    const castRow = e.target.closest('[data-open-cast]');
    if (castRow) {
      openCast(castRow.dataset.openCast,'ranking');
      return;
    }
    const btn = e.target.closest('button');
    if (!btn) return;
    if(btn.dataset.pv132!==undefined){stepPreview132(Number(btn.dataset.pv132));return;}
    if(btn.dataset.restart112!==undefined){requestRestart112(Number(btn.dataset.restart112));return;}
    if(btn.dataset.restartConfirm112!==undefined){performRestart112(Number(btn.dataset.restartConfirm112));return;}
    if(btn.dataset.chapter198!==undefined){openChapter198(Number(btn.dataset.chapter198));return;}
    if(btn.dataset.trophyFilter!==undefined){trophyFilter100=btn.dataset.trophyFilter;achievements100();return;}
    if(btn.dataset.attribute100&&(save?.node==='c3_end'||isC4()||isC5())){const q=state100(),id=btn.dataset.attribute100;if(q.attributePoint&&ATRIBUTOS_INFO.some(a=>a.id===id)&&save.atributos[id]<4){save.atributos[id]++;q.attributePoint=0;save.flags.c4_attribute_max=save.atributos[id]===4;store();render();}return;}
    if(btn.dataset.recap198){recapTab198=btn.dataset.recap198;screen==='end120'?end120():screen==='end110'?end110():screen==='end100'?end100():screen==='end199'?end199():chapterEnd190();return;}
    if(btn.dataset.readingSize){readingPrefs.size=btn.dataset.readingSize;localWrite(PREF_KEY,readingPrefs);readingView();return;}
    if(btn.dataset.readingToggle){const k=btn.dataset.readingToggle;if(['immersive','notices'].includes(k))readingPrefs[k]=!readingPrefs[k];localWrite(PREF_KEY,readingPrefs);readingView();return;}
    if(btn.dataset.replayAct){restoreAct(btn.dataset.replayAct);return;}

    if(phoneReady() && Object.keys(btn.dataset).some(k=>k.startsWith('phone'))){snapshot206(true);const d=btn.dataset,p=phoneData(),chatScroll=root.querySelector?.('.phone-chat200')?.scrollTop||0;if(d.phoneApp){phoneContact='';if(d.phoneApp==='map'){mapSelected=null;mapView();return;}if(d.phoneApp==='ranking'){rankingView();return;}phoneApp=d.phoneApp;}if(d.phoneContact){phoneContact=d.phoneContact;phoneApp='messages';for(const m of phoneMessages().filter(m=>m.who===phoneContact))if(!p.read.includes(m.id))p.read.push(m.id);}if(d.phoneReply){const [id,k]=d.phoneReply.split(':'),m=phoneMessages().find(x=>x.id===id);if(m&&!m.noReply&&!p.replies.some(x=>x.id===id)){const kind=Number(k),text=replyOptions(m)[kind];if(typeof text!=='string')return;const reply={id,kind,text};awardPhone200(m,kind,reply);p.replies.push(reply);if(CAST.some(c=>c.id===m.who)&&!/^c1_(hart_chat|clara_music|luka_movie|maya_books|otavio_film|matteo_food|zoe_photo)$/.test(m.id)){const a=socialFor(m.who);a.trust=clampSocial(a.trust+(kind===0?1:0));}}}if(d.phoneLike){p.likes=p.likes.includes(d.phoneLike)?p.likes.filter(x=>x!==d.phoneLike):[...p.likes,d.phoneLike];}if(d.phoneFollow){p.following=p.following.includes(d.phoneFollow)?p.following.filter(x=>x!==d.phoneFollow):[...p.following,d.phoneFollow];}if(d.phonePublish){const t=document.getElementById('phone-post')?.value.trim();if(t&&p.posts.length<20){p.posts.push({text:t.slice(0,240),kind:0});if(inSeason()&&!save.season190.firstPost){save.season190.firstPost=true;save.season190.stats.popularidade=clampSocial(save.season190.stats.popularidade+1);save.season190.stats.midia=clampSocial(save.season190.stats.midia+1);}}}if(d.phoneComment){const t=document.getElementById('comment-'+d.phoneComment)?.value.trim();const list=p.comments[d.phoneComment]||=[];if(t&&list.length<10)list.push(t.slice(0,120));}store();phoneView();const chat=root.querySelector?.('.phone-chat200');if(chat&&d.phoneReply)chat.scrollTop=chatScroll;else if(chat&&d.phoneContact)chat.scrollTop=chat.scrollHeight;return;}
    if (btn.hasAttribute('data-rank-filter')) {
      rankingFilter = btn.dataset.rankFilter;
      rankingView();
      return;
    }
    if(btn.dataset.origin){draft.origem=btn.dataset.origin;creator();return;}
    if(btn.dataset.motive){draft.motivacao=btn.dataset.motive;creator();return;}
    if (btn.hasAttribute('data-pick-arq')) {
      draft.arquetipo = btn.dataset.pickArq;
      creator();
      return;
    }
    if (btn.hasAttribute('data-pick-pod')) {
      draft.poder_id = btn.dataset.pickPod;
      creator();
      return;
    }
    if (btn.hasAttribute('data-toggle-trait')) {
      const id = btn.dataset.toggleTrait;
      const idx = draft.caracteristicas.indexOf(id);
      if (idx > -1) draft.caracteristicas.splice(idx, 1);
      else { const kind=CARACTERISTICAS.find(t=>t.id===id)?.tipo; if(kind && traitCount(kind)<(kind==='flaw'?3:5)) draft.caracteristicas.push(id); }
      creator();
      return;
    }
    if (btn.hasAttribute('data-attr')) {
      const attr = btn.dataset.attr;
      const delta = Number(btn.dataset.delta);
      const used = Object.values(draft.atributos).reduce((a, b) => a + b, 0) - 5;
      const left = 7 - used;
      const next = draft.atributos[attr] + delta;
      if (next >= 1 && next <= 4 && (delta < 0 || left > 0)) {
        draft.atributos[attr] = next;
        creator();
      }
      return;
    }
    if (btn.hasAttribute('data-choice-idx')) {
      const n = SCENES[save?.node];
      const c = n?.choices?.[Number(btn.dataset.choiceIdx)];
      if (c && evaluateChoice(c).visible && evaluateChoice(c).enabled) move(c.to, c);
      return;
    }
    if(btn.dataset.castBack){if(castBack==='ranking'){castDetail=false;rankingView();window.scrollTo(0,0);}else{castDetail=false;castView();window.scrollTo(0,0);}return;}
    if(btn.dataset.castTab){castTab=btn.dataset.castTab;castSubpage=0;castView();window.scrollTo(0,0);return;}
    if(btn.dataset.castPage!==undefined){castPage=Number(btn.dataset.castPage);castView();window.scrollTo(0,0);return;}
    if(btn.dataset.castSubpage!==undefined){castSubpage=Number(btn.dataset.castSubpage);castView();window.scrollTo(0,0);return;}
    if(btn.dataset.castGroup){castGroup=btn.dataset.castGroup;castView();window.scrollTo(0,0);return;}
    if (btn.hasAttribute('data-pick-cast')) {
      openCast(btn.dataset.pickCast);
      return;
    }
    if (btn.hasAttribute('data-chain190')) {
      chainSelected = btn.dataset.chain190;
      chains190();
      return;
    }
    if (btn.hasAttribute('data-chain')) {
      chainSelected = btn.dataset.chain;
      chainView();
      return;
    }
    if (btn.hasAttribute('data-slot')) {
      slot = Number(btn.dataset.slot);
      save = readSlot(slot);
      slotsView();
      return;
    }

    switch (btn.dataset.action) {
      case 'restartCurrent112': requestRestart112(currentChapter112()?.id);break;
      case 'restartCancel112': restart112=null;chapters198();break;
      case 'chapters198': restart112=null;chapters198();break;
      case 'start190': start190();break;
      case 'start199': start199();break;
      case 'start130':start130();break;
      case 'preview132':startPreview132();break;
      case 'previous132':if(screen==='preview132'&&preview132?.trail.length){const prev=preview132.trail.pop();preview132.node=prev.node;preview132.line=prev.line;showPreview132();}break;
      case 'back132':preview132=null;end130();window.scrollTo?.(0,0);break;
      case 'start120': start120();break;
      case 'album120': album120();break;
      case 'start110': start110();break;
      case 'start100': start100();break;
      case 'achievements100': achievements100();break;
      case 'competition199': competition199();break;
      case 'profile190':seasonPanel190();break;
      case 'mutation190':mutation190();break;
      case 'academic190':academic190();break;
      case 'chains190':chains190();break;
      case 'chainLegacy':chainView();break;
      case 'people190':castDirectory();break;
      case 'drawer': toggleDrawer119(); break;
      case 'menu': menu(); break;
      case 'new':
        if (enter() && !confirm('Substituir o aluno atual deste slot?')) return;
        resetDraft();
        creator();
        break;
      case 'creator-back':
        if (creatorStep > 1) { creatorStep--; creator(); }
        else menu();
        break;
      case 'creator-next':
        if (creatorStep < 6) { creatorStep++; creator(); }
        else finishCreation();
        break;
      case 'resume': drawerOpen = false; if (!save) enter(); if (save) game(); else menu(); break;
      case 'phone': phoneApp='home';phoneContact='';phoneView();break;
      case 'map': mapSelected=null; mapView(); break;
      case 'ranking': rankingView(); break;
      case 'dossier': dossier(); break;
      case 'journal': journal(); break;
      case 'dialogues': dialogues(); break;
      case 'investigation': investigation(); break;
      case 'convictions': convictions(); break;
      case 'gallery': galleryView(); break;
      case 'acts': actsView(); break;
      case 'reading': readingView(); break;
      case 'chain': inSeason()?chains190():chainView(); break;
      case 'cast': castDirectory(); break;
      case 'slots': slotsView(); break;
      case 'end': ending(); break;
      case 'export': exportSave(); break;
      case 'import': importSave(); break;
    }
  });

  if(document.addEventListener){document.addEventListener('visibilitychange',()=>{if(document.hidden){if(readingClock198){track198();store();}}else beginClock198();});}
  if(window.addEventListener)window.addEventListener('pagehide',()=>{if(readingClock198){track198();store();}});
  menu();
})();
